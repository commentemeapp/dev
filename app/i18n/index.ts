// Os idiomas de dev.commente.me (regra da skill marca-commente): es sem prefixo, /pt (Brasil) e /en (inglês
// genérico), com hreflang entre as versões. O idioma sai do caminho; os links internos ganham o prefixo no
// EnlaceRouter (app/components/estructura.tsx), então nenhum href do dicionário leva o idioma.
import { useLocation } from "react-router";
import { en } from "./en";
import { es, type AccionDeError, type TextoDeError } from "./es";
import { pt } from "./pt";

export type { AccionDeError, TextoDeError };

export const IDIOMAS = ["es", "pt", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const LOCALES: Record<Idioma, { html: string; og: string; nombre: string }> = {
	es: { html: "es-CL", og: "es_CL", nombre: "Español" },
	pt: { html: "pt-BR", og: "pt_BR", nombre: "Português · Brasil" },
	en: { html: "en", og: "en_US", nombre: "English" }
};

/** O formato de todo dicionário: o do espanhol, com os literais abertos (string, number). */
type Ampliar<T> = T extends TextoDeError
	? TextoDeError
	: T extends string
		? string
		: T extends number
			? number
			: T extends (...a: infer A) => infer R
				? (...a: A) => Ampliar<R>
				: T extends readonly (infer U)[]
					? readonly Ampliar<U>[]
					: { readonly [K in keyof T]: Ampliar<T[K]> };
export type Textos = Ampliar<typeof es>;

const DICCIONARIOS: Record<Idioma, Textos> = { es, pt, en };

/** O idioma de um caminho: /pt/… e /en/…; o resto é es. */
export function idiomaDe(pathname: string): Idioma {
	const primeiro = pathname.split("/")[1];
	return primeiro === "pt" || primeiro === "en" ? primeiro : "es";
}

/** O caminho sem o prefixo do idioma: /pt/mcp → /mcp. */
export function sinIdioma(pathname: string): string {
	const idioma = idiomaDe(pathname);
	if (idioma === "es") return pathname;
	return pathname.slice(idioma.length + 1) || "/";
}

/** O caminho no idioma: /mcp em pt → /pt/mcp; em es, igual. Só caminhos internos absolutos. */
export function conIdioma(caminho: string, idioma: Idioma): string {
	if (idioma === "es" || !caminho.startsWith("/") || caminho.startsWith("//")) return caminho;
	return caminho === "/" ? `/${idioma}` : `/${idioma}${caminho}`;
}

/** Páginas que por agora só existem em espanhol (50.1 Docs de la API): sem hreflang e sem /pt nem /en. */
export const SOLO_ES = ["/api"] as const;

/** A página existe nesse idioma? `base` é o caminho sem o prefixo do idioma. */
export function existeEn(base: string, idioma: Idioma): boolean {
	return idioma === "es" || !(SOLO_ES as readonly string[]).includes(base);
}

export function textos(idioma: Idioma = "es"): Textos {
	return DICCIONARIOS[idioma];
}

export function useIdioma(): Idioma {
	return idiomaDe(useLocation().pathname);
}

export function useTextos(): Textos {
	return textos(useIdioma());
}
