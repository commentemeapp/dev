import { describe, expect, it } from "vitest";
import {
	leerEjemplos,
	leerHerramientas,
	leerInstalacion,
	leerInstalacionMcp,
	resumenDeRelease,
	seccion
} from "~/lib/enriquecer";

const README = [
	"# vtex-io-mcp",
	"",
	"## Instalación",
	"",
	"```bash",
	"claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
	"```",
	"",
	"### Clientes MCP",
	"",
	"```json",
	'{ "mcpServers": { "vtex-io": { "command": "npx" } } }',
	"```",
	"",
	"```json",
	'{ "servers": { "vtex-io": { "type": "stdio" } } }',
	"```",
	"",
	"```bash",
	"codex mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
	"```",
	"",
	"## Uso",
	"",
	'- "Crea una app VTEX IO llamada `product-reviews`"',
	'- "Que props acepta el `flex-layout.row`? Dame un ejemplo"',
	"",
	"### Herramientas",
	"",
	"**Apps y backend**",
	"",
	"| herramienta | parámetros | que hace |",
	"| --- | --- | --- |",
	"| `scaffold-vtex-app` | `appName` | Genera `manifest.json` y las carpetas. Cada builder trae su ejemplo. |",
	"",
	"**Documentación**",
	"",
	"| herramienta | parámetros | que hace |",
	"| --- | --- | --- |",
	"| `search-concepts` | `query` | Busca en los 391 documentos. |",
	"",
	"## Requisitos"
].join("\n");

describe("leitura do README", () => {
	it("seção vai até o próximo título do mesmo nível", () => {
		expect(seccion(README, /^Uso/)).toContain("product-reviews");
		expect(seccion(README, /^Uso/)).not.toContain("Requisitos");
	});

	it("a instalação de um servidor MCP sai por cliente, com o --scope project para o equipo", () => {
		const lista = leerInstalacionMcp(README, "vtex-io");
		expect(lista.map((i) => i.cliente)).toEqual(["Claude Code", "Claude Desktop", "Cursor", "VS Code", "Codex"]);
		expect(lista[0]?.comando).toBe("claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp");
		expect(lista[0]?.bloque?.codigo).toBe("claude mcp add vtex-io --scope project -- npx -y @commenteme/vtex-io-mcp");
		expect(lista[3]?.bloque?.codigo).toContain('"servers"');
		expect(lista[4]?.comando).toMatch(/^codex mcp add/);
	});

	it("as herramientas por grupo, com a primeira frase e sem Markdown", () => {
		expect(leerHerramientas(README)).toEqual([
			{
				grupo: "Apps y backend",
				herramientas: [{ nombre: "scaffold-vtex-app", descripcion: "Genera manifest.json y las carpetas." }]
			},
			{
				grupo: "Documentación",
				herramientas: [{ nombre: "search-concepts", descripcion: "Busca en los 391 documentos." }]
			}
		]);
	});

	it("os pedidos de exemplo de «Uso», sem as crases", () => {
		expect(leerEjemplos(README)).toEqual([
			"Crea una app VTEX IO llamada product-reviews",
			"Que props acepta el flex-layout.row? Dame un ejemplo"
		]);
	});

	it("extensões: Quick Open e terminal", () => {
		expect(
			leerInstalacion("", {
				tipo: "snippets",
				marketplace: "commenteme.shopify-snippets",
				comando: "ext install commenteme.shopify-snippets"
			})
		).toEqual([
			{ cliente: "VS Code", comando: "ext install commenteme.shopify-snippets", nota: "En Quick Open (Cmd/Ctrl + P)." },
			{ cliente: "Terminal", comando: "code --install-extension commenteme.shopify-snippets" }
		]);
	});
});

describe("resumo da release", () => {
	it("o primeiro item da lista, sem o «by @fulano in …» do GitHub", () => {
		expect(
			resumenDeRelease(
				"## What's Changed\n* feat: búsqueda en los cursos by @zeluizr in https://github.com/x/y/pull/3\n\n**Full Changelog**: …"
			)
		).toBe("Feat: búsqueda en los cursos");
	});
	it("sem lista, a primeira linha que não é título", () => {
		expect(resumenDeRelease("### Corregido\nSeis temas con los colores del Atacama 2.0.")).toBe(
			"Seis temas con los colores del Atacama 2.0."
		);
		expect(resumenDeRelease("")).toBeNull();
	});
});

describe("etiquetas do README", () => {
	it("o Node mínimo dos requisitos (com crase) e o Official MCP Registry", async () => {
		const { leerEtiquetas } = await import("~/lib/enriquecer");
		const md =
			"## Requisitos\n\n- Node `>= 18`.\n\n## Desarrollo\n\nEn el [registry](https://registry.modelcontextprotocol.io/v0.1/servers/x).";
		expect(leerEtiquetas(md)).toEqual(["Node 18 o mayor", "Official MCP Registry"]);
	});
});
