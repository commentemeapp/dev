import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, useRouteLoaderData } from "react-router";
import type { Route } from "./+types/root";
import "@zeluizr/tokens/tokens.css";
import "@zeluizr/tokens/tipo.css";
import "@zeluizr/react/styles.css";
import "@zeluizr/blocks/styles.css";
import "./app.css";
import { EscenaDeError, leerError } from "./components/escena-de-error";
import { conIdioma, existeEn, idiomaDe, IDIOMAS, LOCALES, sinIdioma, textos, useTextos } from "./i18n";
import { env } from "./lib/env.server";

export const links: Route.LinksFunction = () => [
	{ rel: "icon", href: "https://assets.integram.me/marca/commente/v1/favicon.svg", type: "image/svg+xml" }
];

// true si la solicitud declara venir de otro sitio. Sin Origin ni Sec-Fetch-Site (curl, un
// webhook firmado) no hay nada que comparar y se deja pasar: esas rutas se autentican de otra
// forma, con firma o con token.
function esDeOtroOrigen(request: Request): boolean {
	if (request.headers.get("sec-fetch-site") === "cross-site") return true;
	const origen = request.headers.get("origin");
	if (origen === null) return false;
	try {
		return new URL(origen).host !== new URL(env().APP_URL).host;
	} catch {
		return true;
	}
}

// Toda mutación tiene que venir del propio origen, y toda respuesta sale con los encabezados
// de seguridad. Corre también en las rutas de recurso (healthz y las API que se agreguen), que
// la verificación de React Router para acciones no cubre.
const seguridad: Route.MiddlewareFunction = async ({ request }, next) => {
	if (request.method !== "GET" && request.method !== "HEAD" && esDeOtroOrigen(request)) {
		throw new Response(textos(idiomaDe(new URL(request.url).pathname)).errores.origenNoPermitido, { status: 403 });
	}
	const respuesta = await next();
	const encabezados = respuesta.headers;
	encabezados.set("X-Content-Type-Options", "nosniff");
	encabezados.set("X-Frame-Options", "DENY");
	encabezados.set("Referrer-Policy", "strict-origin-when-cross-origin");
	encabezados.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
	// Solo en el build: `npm run dev` corre en http y el navegador recordaría la regla por un año.
	if (import.meta.env.PROD) encabezados.set("Strict-Transport-Security", "max-age=31536000");
	// Nada fuera de producción se indexa: qa, las vistas previas y la máquina de cada uno.
	if (env().APP_ENV !== "produccion") encabezados.set("X-Robots-Tag", "noindex, nofollow");
	return respuesta;
};

export const middleware: Route.MiddlewareFunction[] = [seguridad];

// O id da solicitação (server.js) para o rodapé da Escena de error. Em `npm run dev` não há server.js: sorteia.
export function loader({ request }: Route.LoaderArgs) {
	const solicitud = request.headers.get("x-solicitud") ?? crypto.randomUUID().slice(0, 9).toUpperCase();
	return { solicitud, appUrl: env().APP_URL };
}

export function Layout({ children }: { children: ReactNode }) {
	const { pathname } = useLocation();
	const APP_URL = useRouteLoaderData<{ appUrl?: string }>("root")?.appUrl ?? "https://dev.commente.me";
	const idioma = idiomaDe(pathname);
	const base = sinIdioma(pathname);
	// As três versões da mesma página (es sem prefixo, /pt, /en), e x-default para o espanhol.
	// Página só em es (SOLO_ES): sem alternativas.
	const alternativas = existeEn(base, "pt")
		? [
				...IDIOMAS.map((i) => ({ hreflang: LOCALES[i].html, href: `${APP_URL}${conIdioma(base, i)}` })),
				{ hreflang: "x-default", href: `${APP_URL}${base}` }
			]
		: [];
	return (
		<html lang={LOCALES[idioma].html}>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
				{alternativas.map((a) => (
					<link key={a.hreflang} rel="alternate" hrefLang={a.hreflang} href={a.href} />
				))}
				<meta property="og:locale" content={LOCALES[idioma].og} />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return <Outlet />;
}

// Erro fora do layout (o middleware de origem, uma variável de ambiente que falta): a Escena de error sem a
// cabecera. Os erros das páginas ficam com o ErrorBoundary de app/routes/marco.tsx, com a cabecera.
export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const t = useTextos();
	const { estado, hora } = leerError(error);
	if (estado >= 500) console.error(error);
	return (
		<>
			<title>{`${t.errores.titulo(estado)} · ${t.app.nombre}`}</title>
			<meta name="robots" content="noindex" />
			<EscenaDeError estado={estado} hora={hora} />
		</>
	);
}
