import type { ReactNode } from "react";
import { isRouteErrorResponse, Outlet, useLocation, useRouteError } from "react-router";
import {
	AreaLogo,
	CieloEstrellado,
	LinkProvider,
	NotFoundPage,
	SiteFooter,
	SiteHeader,
	ToastProvider
} from "@zeluizr/react";
import { EnlaceRouter, Faixa } from "~/components/estructura";
import { t } from "~/i18n/es";

/**
 * A moldura das telas da página 67: a Cabecera del sitio com o Logo de área «commente.me | dev» (35 no
 * computador, 27 no celular, como o logo dos outros sites) e o Pie del sitio noite com estrelas.
 */
function Marco({ children }: { children: ReactNode }) {
	const { pathname } = useLocation();
	const atual = t.menu.items.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href)))?.href;
	return (
		<LinkProvider component={EnlaceRouter}>
			<ToastProvider>
				<SiteHeader
					className="cabecera-dev"
					logo={<AreaLogo brand="commente" area="dev" size={35} aria-label={t.menu.logo} />}
					links={t.menu.items}
					current={atual}
					cta={t.menu.cta}
					openMenuLabel={t.menu.abrir}
					closeMenuLabel={t.menu.cerrar}
					aria-label={t.menu.etiqueta}
				/>
				<main id="contenido">{children}</main>
				<div className="pie-noche">
					<CieloEstrellado siempre className="pie-noche__cielo" />
					<SiteFooter
						logoHref="https://www.commente.me"
						tagline={t.pie.tagline}
						columns={t.pie.columnas}
						legalLinks={t.pie.legales}
						languages={t.pie.idiomas}
						language="es"
						languageLabel={t.pie.idioma}
						legal={
							<>
								© {new Date().getFullYear()}{" "}
								{/* O Email Obfuscation do Cloudflare troca o endereço; os marcadores o desligam. */}
								<span dangerouslySetInnerHTML={{ __html: `<!--email_off-->${t.pie.legal}<!--/email_off-->` }} />
							</>
						}
					/>
				</div>
			</ToastProvider>
		</LinkProvider>
	);
}

export default function Layout() {
	return (
		<Marco>
			<Outlet />
		</Marco>
	);
}

/** Erro em qualquer página: a Página 404 (ou o código do erro), sempre com a cabecera e o pie. */
export function ErrorBoundary() {
	const error = useRouteError();
	const noEncontrada = isRouteErrorResponse(error) && error.status === 404;
	if (!isRouteErrorResponse(error)) console.error(error);
	const codigo = isRouteErrorResponse(error) ? String(error.status) : "500";
	return (
		<Marco>
			<title>
				{noEncontrada ? `${t.errores.noEncontrada} · ${t.app.nombre}` : `${t.errores.titulo} · ${t.app.nombre}`}
			</title>
			<meta name="robots" content="noindex" />
			<Faixa>
				<NotFoundPage
					code={codigo}
					title={noEncontrada ? t.errores.noEncontrada : t.errores.titulo}
					description={noEncontrada ? t.errores.noEncontradaDetalle : t.errores.detalle}
					primaryAction={{ label: t.errores.volver, href: "/" }}
					secondaryAction={{ label: t.errores.verHerramientas, href: "/#herramientas" }}
				/>
			</Faixa>
		</Marco>
	);
}
