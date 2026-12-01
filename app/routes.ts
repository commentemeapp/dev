import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

// Rotas explícitas (página 67 do Figma, quadro 50.2): a URL pública se decide aqui.
export default [
	// Rotas de recurso
	route("healthz", "routes/healthz.ts"),
	route("robots.txt", "routes/robots-txt.ts"),
	route("sitemap.xml", "routes/sitemap-xml.ts"),

	// es sem prefixo, /pt (Brasil) e /en (inglês): as mesmas páginas, com ids próprios por idioma.
	...(["es", "pt", "en"] as const).flatMap((idioma) => {
		const id = (nome: string) => (idioma === "es" ? nome : `${nome}-${idioma}`);
		const paginas = layout("routes/marco.tsx", { id: id("marco") }, [
			// 67.1: todas, ou filtradas por ?plataforma=; /mcp, /agentes, /skills e /snippets filtram pelo tipo.
			index("routes/inicio.tsx", { id: id("inicio") }),
			// 50.1 Docs de la API: só em espanhol por agora (sem /pt/api nem /en/api); antes de :tipo.
			...(idioma === "es" ? [route("api", "routes/docs-api.tsx", { id: "docs-api" })] : []),
			route(":tipo", "routes/inicio.tsx", { id: id("lista") }),
			// 67.2: a página de uma ferramenta; o tema é /tema.
			route("tema", "routes/herramienta.tsx", { id: id("tema") }),
			route(":tipo/:slug", "routes/herramienta.tsx", { id: id("herramienta") }),
			// Qualquer outro caminho: a 404.
			route("*", "routes/no-encontrada.tsx", { id: id("no-encontrada") })
		]);
		return idioma === "es" ? [paginas] : prefix(idioma, [paginas]);
	})
] satisfies RouteConfig;
