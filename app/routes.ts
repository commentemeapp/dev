import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

// Rotas explícitas (página 67 do Figma, quadro 50.2): a URL pública se decide aqui.
export default [
	// Rotas de recurso
	route("healthz", "routes/healthz.ts"),
	route("robots.txt", "routes/robots-txt.ts"),
	route("sitemap.xml", "routes/sitemap-xml.ts"),

	layout("routes/marco.tsx", [
		// 67.1: todas, ou filtradas por ?plataforma=; /mcp, /agentes, /skills e /snippets filtram pelo tipo.
		index("routes/inicio.tsx", { id: "inicio" }),
		route(":tipo", "routes/inicio.tsx", { id: "lista" }),
		// 67.2: a página de uma ferramenta; o tema é /tema.
		route("tema", "routes/herramienta.tsx", { id: "tema" }),
		route(":tipo/:slug", "routes/herramienta.tsx", { id: "herramienta" }),
		// Qualquer outro caminho: a 404.
		route("*", "routes/no-encontrada.tsx")
	])
] satisfies RouteConfig;
