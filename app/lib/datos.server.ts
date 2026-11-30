// Os dados de cada ferramenta no servidor: começa pela fotografia app/data/enriquecido.json (gravada
// por npm run datos e no build) e, em produção, renova uma vez por dia em segundo plano. O que falhar
// fica com o último valor bom; a página nunca espera a renovação nem fica em branco.
import fotografia from "../data/enriquecido.json";
import { CATALOGO, type Herramienta } from "./catalogo";
import { enriquecer, VACIO, type Enriquecido } from "./enriquecer";

const UN_DIA = 24 * 60 * 60 * 1000;

let datos: Record<string, Enriquecido> = fotografia as unknown as Record<string, Enriquecido>;
let ultimaRenovacion = 0;
let renovando: Promise<void> | undefined;

async function renovar(): Promise<void> {
	const novo: Record<string, Enriquecido> = { ...datos };
	for (const h of CATALOGO) {
		const { datos: d, errores } = await enriquecer(h, datos[h.slug] ?? VACIO, { token: process.env.GITHUB_TOKEN });
		novo[h.slug] = d;
		if (errores.length) console.warn(`[datos] ${h.slug}: ${errores.join("; ")}`);
	}
	datos = novo;
}

/** Dispara a renovação diária sem esperar por ela (só em produção). */
function talvezRenovar(): void {
	if (process.env.NODE_ENV !== "production" || renovando) return;
	if (Date.now() - ultimaRenovacion < UN_DIA) return;
	ultimaRenovacion = Date.now();
	renovando = renovar()
		.catch((e) => console.error("[datos] renovación falló", e))
		.finally(() => (renovando = undefined));
}

export function datosDe(h: Herramienta): Enriquecido {
	talvezRenovar();
	return datos[h.slug] ?? VACIO;
}

export function todosLosDatos(): Record<string, Enriquecido> {
	talvezRenovar();
	return datos;
}
