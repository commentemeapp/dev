// O catálogo das ferramentas abertas: a fonte única é app/data/catalogo.json. Aqui ficam os tipos,
// os rótulos e as rotas de cada tipo e plataforma.
import lista from "../data/catalogo.json";

export type Tipo = "mcp" | "agentes" | "skills" | "snippets" | "tema";
export type Plataforma = "vtex-io" | "shopify" | "adobe-commerce" | "tiendanube";

export interface Herramienta {
	tipo: Tipo;
	slug: string;
	nombre: string;
	plataformas: Plataforma[];
	descripcion: string;
	descripcionPt?: string;
	descripcionEn?: string;
	repo: string;
	npm: string | null;
	marketplace: string | null;
	comando: string;
	licencia: string;
	icono: string;
}

export const CATALOGO = lista as Herramienta[];

export const TIPOS: Tipo[] = ["mcp", "agentes", "skills", "snippets", "tema"];
export const PLATAFORMAS: Plataforma[] = ["vtex-io", "shopify", "adobe-commerce", "tiendanube"];

export function esPlataforma(valor: string | null): valor is Plataforma {
	return valor !== null && (PLATAFORMAS as string[]).includes(valor);
}

/** A rota da página de uma ferramenta: /mcp/vtex-io-mcp; o tema é /tema. */
export function rutaDe(h: Pick<Herramienta, "tipo" | "slug">): string {
	return h.tipo === "tema" ? "/tema" : `/${h.tipo}/${h.slug}`;
}

/** A rota da lista de um tipo (/mcp, /agentes…). O tema não tem lista. */
export function rutaDeTipo(tipo: Exclude<Tipo, "tema">): string {
	return `/${tipo}`;
}

export function buscar(tipo: string, slug?: string): Herramienta | undefined {
	if (tipo === "tema") return CATALOGO.find((h) => h.tipo === "tema");
	return CATALOGO.find((h) => h.tipo === tipo && h.slug === slug);
}

/** As ferramentas de um tipo e de uma plataforma; sem filtro, todas. «agentes» inclui as skills (a cabecera diz «Agentes y skills»). */
export function filtrar({ tipo, plataforma }: { tipo?: Tipo; plataforma?: Plataforma }): Herramienta[] {
	return CATALOGO.filter((h) => {
		if (tipo === "agentes" && !(h.tipo === "agentes" || h.tipo === "skills")) return false;
		if (tipo && tipo !== "agentes" && h.tipo !== tipo) return false;
		if (plataforma && !h.plataformas.includes(plataforma)) return false;
		return true;
	});
}

/** As outras ferramentas da mesma plataforma, para «También para …» (até três). */
export function relacionadas(h: Herramienta): Herramienta[] {
	const plataforma = h.plataformas[0];
	return CATALOGO.filter(
		(o) => o.slug !== h.slug && (plataforma ? o.plataformas.includes(plataforma) : o.tipo === "snippets")
	).slice(0, 3);
}

/** A descrição no idioma da página (o catálogo traz es, pt e en); sem tradução, a de es. */
export function descripcionDe(
	h: Pick<Herramienta, "descripcion" | "descripcionPt" | "descripcionEn">,
	idioma: "es" | "pt" | "en"
): string {
	if (idioma === "pt") return h.descripcionPt ?? h.descripcion;
	if (idioma === "en") return h.descripcionEn ?? h.descripcion;
	return h.descripcion;
}

/** A Marca de plataforma (Figma 12, 742:1268) da ferramenta: a cor e o logo da plataforma. Sem plataforma, nenhuma. */
export function marcaDe(h: {
	plataformas: Plataforma[];
}): "vtex" | "shopify" | "adobe-commerce" | "tiendanube" | undefined {
	const p = h.plataformas[0];
	return p === "vtex-io" ? "vtex" : p;
}
