import { CATALOGO, rutaDe } from "~/lib/catalogo";
import { env } from "~/lib/env.server";

// O início, as quatro listas e a página de cada ferramenta.
export function loader() {
	const base = env().APP_URL;
	const caminhos = ["/", "/mcp", "/agentes", "/skills", "/snippets", ...CATALOGO.map(rutaDe)];
	const urls = caminhos.map((c) => `  <url><loc>${base}${c === "/" ? "" : c}</loc></url>`).join("\n");
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
	return new Response(xml, {
		headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" }
	});
}
