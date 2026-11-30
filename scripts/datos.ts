// npm run datos: lê a versão, os «Cambios» e o README de cada ferramenta do catalogo.json e grava a
// fotografia em app/data/enriquecido.json. O que falhar fica com o valor anterior: a tela nunca fica
// em branco. GITHUB_TOKEN (opcional) sobe o limite da API do GitHub.
//   node scripts/datos.ts            grava
//   node scripts/datos.ts --ver      só mostra o que mudaria
import { readFileSync, writeFileSync } from "node:fs";
import type { Herramienta } from "../app/lib/catalogo.ts";
import { enriquecer, VACIO, type Enriquecido } from "../app/lib/enriquecer.ts";

const raiz = new URL("..", import.meta.url).pathname;
const catalogo = JSON.parse(readFileSync(`${raiz}app/data/catalogo.json`, "utf8")) as Herramienta[];
const arquivo = `${raiz}app/data/enriquecido.json`;
let anterior: Record<string, Enriquecido> = {};
try {
	anterior = JSON.parse(readFileSync(arquivo, "utf8"));
} catch {
	// primeira vez
}

const novo: Record<string, Enriquecido> = {};
let falhas = 0;
for (const h of catalogo) {
	const { datos, errores } = await enriquecer(h, anterior[h.slug] ?? VACIO, { token: process.env.GITHUB_TOKEN });
	novo[h.slug] = datos;
	if (errores.length) falhas++;
	console.log(
		`${errores.length ? "~" : "✓"} ${h.slug.padEnd(24)} v${datos.version ?? "-"} · ${datos.cambios.length} cambios · ${datos.instalacion.length} instalaciones · ${datos.herramientas.reduce((n, g) => n + g.herramientas.length, 0)} herramientas · ${datos.ejemplos.length} ejemplos${errores.length ? ` · ${errores.join("; ")}` : ""}`
	);
}

if (!process.argv.includes("--ver")) writeFileSync(arquivo, `${JSON.stringify(novo, null, "\t")}\n`);
console.log(`${catalogo.length} herramientas, ${falhas} con alguna fuente sin respuesta (quedó el valor anterior).`);
