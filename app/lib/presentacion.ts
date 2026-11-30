// Como cada ferramenta aparece: as etiquetas do cartão e o banner do repositório (imagem OG).
import type { Textos } from "~/i18n";
import type { Herramienta } from "./catalogo";

/**
 * As etiquetas da Tarjeta de herramienta, como no Figma (67.1): a plataforma, depois a versão (nos
 * servidores MCP) ou o lugar onde roda (Claude Code, VS Code…), e a licença.
 */
export function etiquetasDe(h: Herramienta, version: string | null, t: Textos): string[] {
	const plataformas = h.plataformas.map((p) => t.plataformas[p]);
	const lugar = t.etiquetas[h.tipo];
	const segunda = h.tipo === "mcp" && version ? [`v${version}`] : Array.isArray(lugar) ? lugar : [lugar as string];
	return [...plataformas, ...segunda, h.licencia];
}

/** O banner do README do repositório: a imagem OG da página da ferramenta. */
export function bannerDe(repo: string): string {
	return `https://raw.githubusercontent.com/${repo}/main/.github/assets/banner.png`;
}
