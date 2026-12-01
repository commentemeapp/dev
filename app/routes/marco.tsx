import type { ReactNode } from "react";
import { Outlet, useLocation, useNavigate, useRouteError } from "react-router";
import { AreaLogo, CieloEstrellado, LinkProvider, SiteFooter, SiteHeader, ToastProvider } from "@zeluizr/react";
import { EnlaceRouter } from "~/components/estructura";
import { EscenaDeError, leerError } from "~/components/escena-de-error";
import { conIdioma, existeEn, IDIOMAS, LOCALES, sinIdioma, useIdioma, useTextos, type Idioma } from "~/i18n";

/**
 * A moldura das telas da página 67: a Cabecera del sitio com o Logo de área «commente.me | dev» (35 no
 * computador, 27 no celular, como o logo dos outros sites) e o Pie del sitio noite com estrelas.
 */
function Marco({ children, sinPie = false }: { children: ReactNode; sinPie?: boolean }) {
	const t = useTextos();
	const idioma = useIdioma();
	const navegar = useNavigate();
	const { pathname: comIdioma, search, hash } = useLocation();
	const pathname = sinIdioma(comIdioma);
	const atual = t.menu.items.find((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href)))?.href;
	// Trocar de idioma mantém a mesma página (regra da skill): /mcp em pt é /pt/mcp.
	// Página só em es (/api): o outro idioma abre o início dele.
	const trocarIdioma = (novo: string) =>
		navegar(
			existeEn(pathname, novo as Idioma)
				? `${conIdioma(pathname, novo as Idioma)}${search}${hash}`
				: conIdioma("/", novo as Idioma)
		);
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
				{sinPie ? null : (
					<div className="pie-noche">
						<CieloEstrellado siempre className="pie-noche__cielo" />
						<SiteFooter
							logoHref="https://www.commente.me"
							tagline={t.pie.tagline}
							columns={t.pie.columnas}
							legalLinks={t.pie.legales}
							languages={IDIOMAS.map((code) => ({ code, label: LOCALES[code].nombre }))}
							language={idioma}
							onLanguageChange={trocarIdioma}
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
				)}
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

/** Erro em qualquer página: a Escena de error (Figma 68) com a cabecera, sem o pie, como no Figma. */
export function ErrorBoundary() {
	const t = useTextos();
	const error = useRouteError();
	const { estado, hora } = leerError(error);
	if (estado >= 500) console.error(error);
	return (
		<Marco sinPie>
			<title>{`${t.errores.titulo(estado)} · ${t.app.nombre}`}</title>
			<meta name="robots" content="noindex" />
			<EscenaDeError estado={estado} hora={hora} />
		</Marco>
	);
}
