import { conIdioma, IDIOMAS, LOCALES } from "~/i18n";
import { CATALOGO, rutaDe } from "~/lib/catalogo";
import { env } from "~/lib/env.server";

// O início, as quatro listas e a página de cada ferramenta, em es, pt e en, com as versões ligadas por hreflang;
// e /api (50.1 Docs de la API), só em es.
export function loader() {
	const base = env().APP_URL;
	const caminhos = ["/", "/mcp", "/agentes", "/skills", "/snippets", ...CATALOGO.map(rutaDe)];
	const url = (c: string) => `${base}${c === "/" ? "" : c}`;
	const urls = caminhos
		.flatMap((c) =>
			IDIOMAS.map((idioma) => {
				const alternativas = IDIOMAS.map(
					(i) => `    <xhtml:link rel="alternate" hreflang="${LOCALES[i].html}" href="${url(conIdioma(c, i))}"/>`
				).join("\n");
				return `  <url>\n    <loc>${url(conIdioma(c, idioma))}</loc>\n${alternativas}\n  </url>`;
			})
		)
		.concat(`  <url>\n    <loc>${url("/api")}</loc>\n  </url>`)
		.join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" }
	});
}
