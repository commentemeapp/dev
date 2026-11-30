import { z } from "zod";

const vacioAIndefinido = (valor: unknown) => (valor === "" ? undefined : valor);

const esquema = z.object({
	// URL pública, sin barra final. De ella salen el origen aceptado para formularios y los enlaces absolutos.
	APP_URL: z.url({ protocol: /^https?$/ }).transform((url) => url.replace(/\/+$/, "")),
	// Solo "produccion" se deja indexar por buscadores; ver app/root.tsx.
	APP_ENV: z.enum(["desarrollo", "qa", "produccion"]),
	// La lee server.js; aquí se valida para que un valor raro no pase en silencio.
	PORT: z.preprocess(vacioAIndefinido, z.coerce.number().int().min(1).max(65535).optional())
});

export type Entorno = z.infer<typeof esquema>;

let cache: Entorno | undefined;

// Lee y valida en la primera llamada, no al importar: el build importa los módulos del servidor
// sin las variables de producción.
export function env(): Entorno {
	if (cache) return cache;
	const resultado = esquema.safeParse(process.env);
	if (!resultado.success) {
		const problemas = resultado.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`);
		throw new Error(`Variables de entorno inválidas:\n${problemas.join("\n")}`);
	}
	cache = resultado.data;
	return cache;
}

/** Solo para pruebas: obliga a la próxima llamada a env() a leer process.env de nuevo. */
export function reiniciarEnv(): void {
	cache = undefined;
}
