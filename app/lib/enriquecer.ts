// O que não está no catalogo.json e muda com cada versão: a versão publicada, os «Cambios» (GitHub
// Releases), a descrição do repositório e, nos servidores MCP, as seções do README (instalação por
// cliente, herramientas e «Pídelo así»). Sem dependência do servidor: o script scripts/datos.ts e o
// app/lib/datos.server.ts usam o mesmo código. Quando uma fonte falha, fica o valor anterior.
import type { Herramienta } from "./catalogo";

export interface Cambio {
	version: string;
	fecha: string | null;
	texto: string;
}

export interface Instalacion {
	/** «Claude Code», «Claude Desktop», «Cursor», «VS Code», «Codex», «Terminal»… */
	cliente: string;
	/** O comando principal, num Campo para copiar. */
	comando?: string;
	/** Configuração ou comando extra, num Bloque de código. */
	bloque?: { titulo: string; codigo: string };
	nota?: string;
}

export interface HerramientaDelServidor {
	nombre: string;
	descripcion: string;
}

export interface GrupoDeHerramientas {
	grupo: string;
	herramientas: HerramientaDelServidor[];
}

export interface Enriquecido {
	version: string | null;
	descripcionLarga: string | null;
	cambios: Cambio[];
	instalacion: Instalacion[];
	herramientas: GrupoDeHerramientas[];
	ejemplos: string[];
	/** Etiquetas tiradas do README: «Node 18 o mayor», «Official MCP Registry». */
	etiquetas: string[];
	/** Quando cada parte foi lida pela última vez com sucesso (ISO). */
	actualizado: string | null;
}

export const VACIO: Enriquecido = {
	version: null,
	descripcionLarga: null,
	cambios: [],
	instalacion: [],
	herramientas: [],
	ejemplos: [],
	etiquetas: [],
	actualizado: null
};

// ---- Leitura do README (pura) --------------------------------------------------------------------

/** O trecho de uma seção (## ou ###) até a próxima do mesmo nível ou acima. */
export function seccion(md: string, titulo: RegExp, nivel = 2): string {
	const linhas = md.split("\n");
	const inicio = linhas.findIndex((l) => new RegExp(`^#{${nivel}} `).test(l) && titulo.test(l.replace(/^#+ /, "")));
	if (inicio < 0) return "";
	const fim = linhas.findIndex((l, i) => i > inicio && new RegExp(`^#{1,${nivel}} `).test(l));
	return linhas.slice(inicio + 1, fim < 0 ? undefined : fim).join("\n");
}

/** Os blocos de código de um trecho, com a linguagem. */
export function bloques(md: string): { lenguaje: string; codigo: string }[] {
	return [...md.matchAll(/```([a-z]*)\n([\s\S]*?)```/g)].map((m) => ({
		lenguaje: m[1] ?? "",
		codigo: (m[2] ?? "").trimEnd()
	}));
}

const semMarcas = (texto: string) =>
	texto
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[`*_]/g, "")
		.trim();

/** A primeira frase de uma célula, sem Markdown e sem a lista depois dos dois pontos: «Referencia REST de una API de VTEX.». */
function primeraFrase(texto: string): string {
	const limpo = semMarcas(texto);
	const fim = limpo.search(/(\.(\s|$)|:\s)/);
	return fim < 0 ? limpo : `${limpo.slice(0, fim)}.`;
}

/**
 * Uma linha sobre a release: o primeiro item da lista (sem o «by @fulano in https://…» das notas
 * geradas pelo GitHub); sem lista, a primeira linha de texto que não é título.
 */
export function resumenDeRelease(cuerpo: string): string | null {
	const linhas = cuerpo.split("\n").map((l) => l.trim());
	const item = linhas.find((l) => /^[-*] /.test(l));
	const texto = item ?? linhas.find((l) => l && !l.startsWith("#") && !/^\*\*Full Changelog/.test(l));
	if (!texto) return null;
	const limpo = semMarcas(
		texto
			.replace(/^[-*] /, "")
			.replace(/\s+by @\S+ in https?:\/\/\S+$/, "")
			.replace(/\s+in https?:\/\/\S+$/, "")
	);
	return limpo ? limpo.charAt(0).toUpperCase() + limpo.slice(1) : null;
}

/** As herramientas de «### Herramientas»: cada grupo em negrito seguido da tabela. */
export function leerHerramientas(md: string): GrupoDeHerramientas[] {
	const trecho = seccion(md, /^Herramientas/, 3);
	const grupos: GrupoDeHerramientas[] = [];
	let atual: GrupoDeHerramientas | undefined;
	for (const linha of trecho.split("\n")) {
		const grupo = linha.match(/^\*\*([^*]+)\*\*\s*$/);
		if (grupo?.[1]) {
			atual = { grupo: grupo[1].trim(), herramientas: [] };
			grupos.push(atual);
			continue;
		}
		const celulas = linha.split("|").map((c) => c.trim());
		if (celulas.length < 4 || !celulas[1] || /^-+$/.test(celulas[1]) || /^herramienta$/i.test(celulas[1])) continue;
		const nombre = semMarcas(celulas[1]);
		const descripcion = celulas[celulas.length - 2] ?? "";
		if (!atual) {
			atual = { grupo: "Herramientas", herramientas: [] };
			grupos.push(atual);
		}
		atual.herramientas.push({ nombre, descripcion: primeraFrase(descripcion) });
	}
	return grupos.filter((g) => g.herramientas.length);
}

/** Os pedidos de exemplo de «## Uso»: os itens da lista entre aspas. */
export function leerEjemplos(md: string): string[] {
	const trecho = seccion(md, /^Uso\b/, 2);
	return [...trecho.matchAll(/^- "(.+)"\s*$/gm)].map((m) => semMarcas(m[1] ?? "")).filter(Boolean);
}

/** Etiquetas do README: o Node mínimo de «## Requisitos» e o Official MCP Registry, se o README cita. */
export function leerEtiquetas(md: string): string[] {
	const etiquetas: string[] = [];
	const node = semMarcas(seccion(md, /^Requisitos/, 2)).match(/Node(?:\.js)?\s*(?:>=\s*)?(\d+)/);
	if (node?.[1]) etiquetas.push(`Node ${node[1]} o mayor`);
	if (md.includes("registry.modelcontextprotocol.io")) etiquetas.push("Official MCP Registry");
	return etiquetas;
}

/** A instalação por cliente de um servidor MCP, a partir de «## Instalación». */
export function leerInstalacionMcp(md: string, nombreServidor: string): Instalacion[] {
	const trecho = seccion(md, /^Instalaci[oó]n/, 2);
	const todos = bloques(trecho);
	const claude = todos.find((b) => b.codigo.startsWith("claude mcp add"))?.codigo;
	const desktop = todos.find((b) => b.lenguaje === "json" && b.codigo.includes('"mcpServers"'))?.codigo;
	const vscode = todos.find((b) => b.lenguaje === "json" && b.codigo.includes('"servers"'))?.codigo;
	const codex = todos.find((b) => b.codigo.startsWith("codex mcp add"))?.codigo;
	const lista: Instalacion[] = [];
	if (claude) {
		lista.push({
			cliente: "Claude Code",
			comando: claude,
			bloque: {
				titulo: "Para todo el equipo · .mcp.json",
				codigo: claude.replace(`add ${nombreServidor} --`, `add ${nombreServidor} --scope project --`)
			}
		});
	}
	if (desktop)
		lista.push({ cliente: "Claude Desktop", bloque: { titulo: "claude_desktop_config.json", codigo: desktop } });
	if (desktop)
		lista.push({ cliente: "Cursor", bloque: { titulo: "~/.cursor/mcp.json o .cursor/mcp.json", codigo: desktop } });
	if (vscode) lista.push({ cliente: "VS Code", bloque: { titulo: ".vscode/mcp.json", codigo: vscode } });
	if (codex) lista.push({ cliente: "Codex", comando: codex });
	return lista;
}

/** A instalação dos outros tipos: o que o README mostra em «## Instalación». */
export function leerInstalacion(md: string, h: Pick<Herramienta, "tipo" | "marketplace" | "comando">): Instalacion[] {
	const todos = bloques(seccion(md, /^Instalaci[oó]n/, 2));
	if (h.tipo === "agentes") {
		const plugin = todos.find((b) => b.codigo.startsWith("/plugin marketplace add"))?.codigo;
		return [
			{
				cliente: "Claude Code",
				comando: h.comando,
				bloque: plugin ? { titulo: "En Claude Code", codigo: plugin } : undefined
			}
		];
	}
	if (h.tipo === "skills") {
		const varios = todos.find((b) => b.codigo.includes(" -a "))?.codigo;
		return [
			{ cliente: "Claude Code", comando: h.comando },
			...(varios ? [{ cliente: "Varios agentes", comando: varios }] : [])
		];
	}
	if (h.marketplace) {
		return [
			{ cliente: "VS Code", comando: `ext install ${h.marketplace}`, nota: "En Quick Open (Cmd/Ctrl + P)." },
			{ cliente: "Terminal", comando: `code --install-extension ${h.marketplace}` }
		];
	}
	return [{ cliente: "Terminal", comando: h.comando }];
}

// ---- Fontes remotas ------------------------------------------------------------------------------

type Buscar = typeof fetch;

async function json<T>(buscar: Buscar, url: string, init?: RequestInit): Promise<T> {
	const r = await buscar(url, { ...init, signal: AbortSignal.timeout(8000) });
	if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
	return (await r.json()) as T;
}

const cabecalhosGithub = (token?: string): HeadersInit => ({
	Accept: "application/vnd.github+json",
	"User-Agent": "dev-commente-me",
	...(token ? { Authorization: `Bearer ${token}` } : {})
});

async function versionPublicada(buscar: Buscar, h: Herramienta, token?: string): Promise<string | null> {
	if (h.npm) return (await json<{ version: string }>(buscar, `https://registry.npmjs.org/${h.npm}/latest`)).version;
	if (h.marketplace) {
		const r = await json<{ results: { extensions: { versions: { version: string }[] }[] }[] }>(
			buscar,
			"https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery",
			{
				method: "POST",
				headers: { "Content-Type": "application/json", Accept: "application/json;api-version=3.0-preview.1" },
				body: JSON.stringify({ filters: [{ criteria: [{ filterType: 7, value: h.marketplace }] }], flags: 1 })
			}
		);
		const publicada = r.results[0]?.extensions[0]?.versions[0]?.version;
		if (publicada) return publicada;
		// Fora do Marketplace: a última release do GitHub.
	}
	const ultima = await buscar(`https://api.github.com/repos/${h.repo}/releases/latest`, {
		headers: cabecalhosGithub(token),
		signal: AbortSignal.timeout(8000)
	});
	if (ultima.status === 404) return null;
	if (!ultima.ok) throw new Error(`releases/latest: HTTP ${ultima.status}`);
	return ((await ultima.json()) as { tag_name: string }).tag_name.replace(/^v/, "");
}

async function cambios(buscar: Buscar, repo: string, token?: string): Promise<Cambio[]> {
	const lista = await json<
		{ tag_name: string; name: string | null; body: string | null; published_at: string | null; draft: boolean }[]
	>(buscar, `https://api.github.com/repos/${repo}/releases?per_page=3`, { headers: cabecalhosGithub(token) });
	return lista
		.filter((r) => !r.draft)
		.map((r) => ({
			version: r.tag_name.replace(/^v/, ""),
			fecha: r.published_at,
			texto: resumenDeRelease(r.body ?? "") ?? semMarcas(r.name ?? r.tag_name)
		}));
}

async function descripcionDelRepo(buscar: Buscar, repo: string, token?: string): Promise<string | null> {
	return (
		await json<{ description: string | null }>(buscar, `https://api.github.com/repos/${repo}`, {
			headers: cabecalhosGithub(token)
		})
	).description;
}

async function readme(buscar: Buscar, repo: string): Promise<string> {
	for (const rama of ["main", "dev"]) {
		const r = await buscar(`https://raw.githubusercontent.com/${repo}/${rama}/README.md`, {
			signal: AbortSignal.timeout(8000)
		});
		if (r.ok) return r.text();
	}
	throw new Error(`${repo}: README sin respuesta`);
}

/** Uma parte que falha devolve o valor anterior; só o que deu certo atualiza. */
async function ou<T>(promessa: Promise<T>, anterior: T, erros: string[], rotulo: string): Promise<T> {
	try {
		return await promessa;
	} catch (e) {
		erros.push(`${rotulo}: ${(e as Error).message}`);
		return anterior;
	}
}

export async function enriquecer(
	h: Herramienta,
	anterior: Enriquecido = VACIO,
	opciones: { buscar?: Buscar; token?: string } = {}
): Promise<{ datos: Enriquecido; errores: string[] }> {
	const buscar = opciones.buscar ?? fetch;
	const erros: string[] = [];
	const md = await ou(readme(buscar, h.repo), "", erros, "readme");
	const servidor = h.tipo === "mcp" ? (h.comando.match(/claude mcp add (\S+)/)?.[1] ?? h.slug) : h.slug;
	const datos: Enriquecido = {
		version: await ou(versionPublicada(buscar, h, opciones.token), anterior.version, erros, "version"),
		descripcionLarga: await ou(
			descripcionDelRepo(buscar, h.repo, opciones.token),
			anterior.descripcionLarga,
			erros,
			"descripcion"
		),
		cambios: await ou(cambios(buscar, h.repo, opciones.token), anterior.cambios, erros, "cambios"),
		instalacion: md
			? h.tipo === "mcp"
				? leerInstalacionMcp(md, servidor)
				: leerInstalacion(md, h)
			: anterior.instalacion,
		herramientas: md && h.tipo === "mcp" ? leerHerramientas(md) : anterior.herramientas,
		ejemplos: md && h.tipo === "mcp" ? leerEjemplos(md) : anterior.ejemplos,
		etiquetas: md ? leerEtiquetas(md) : (anterior.etiquetas ?? []),
		actualizado: erros.length ? anterior.actualizado : new Date().toISOString()
	};
	return { datos, errores: erros };
}
