import { forwardRef, type ReactNode } from "react";
import { Link } from "react-router";
import { conIdioma, useIdioma } from "~/i18n";
import type { LinkComponentProps } from "@zeluizr/react";

/**
 * A arrumação das telas da página 67: a faixa de largura total (conteúdo até 1440, 88 em cima e
 * embaixo; 56 e 16 de margem no celular). Só layout com os tokens; as peças são do @zeluizr/react.
 */

/**
 * O link do React Router para os componentes do pacote. Link absoluto abre em outra aba. O caminho interno ganha o
 * prefixo do idioma da página (/pt, /en): os dicionários nunca levam o idioma no href.
 */
export const EnlaceRouter = forwardRef<HTMLAnchorElement, LinkComponentProps>(function EnlaceRouter(
	{ href: original, ...props },
	ref
) {
	const href = conIdioma(original, useIdioma());
	if (/^https?:/.test(href)) return <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" {...props} />;
	if (/^(mailto:|#)/.test(href)) return <a ref={ref} href={href} {...props} />;
	return <Link ref={ref} to={href} {...props} />;
});

export function Faixa({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
	return (
		<section id={id} className={["faixa", className ?? ""].join(" ").trim()}>
			<div className="contenedor">{children}</div>
		</section>
	);
}
