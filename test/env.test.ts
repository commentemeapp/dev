import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { env, reiniciarEnv } from "~/lib/env.server";

describe("env()", () => {
	beforeEach(() => {
		reiniciarEnv();
		vi.stubEnv("APP_URL", "https://ejemplo.com/");
		vi.stubEnv("APP_ENV", "qa");
		vi.stubEnv("PORT", "");
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		reiniciarEnv();
	});

	it("valida y quita la barra final de APP_URL", () => {
		expect(env()).toEqual({ APP_URL: "https://ejemplo.com", APP_ENV: "qa" });
	});

	it("convierte PORT en número", () => {
		vi.stubEnv("PORT", "8080");
		expect(env().PORT).toBe(8080);
	});

	it("rechaza un APP_ENV fuera de la lista", () => {
		vi.stubEnv("APP_ENV", "staging");
		expect(() => env()).toThrow(/APP_ENV/);
	});

	it("rechaza una APP_URL que no es http ni https", () => {
		vi.stubEnv("APP_URL", "ftp://ejemplo.com");
		expect(() => env()).toThrow(/APP_URL/);
	});

	it("guarda el resultado: no vuelve a leer process.env", () => {
		expect(env().APP_ENV).toBe("qa");
		vi.stubEnv("APP_ENV", "produccion");
		expect(env().APP_ENV).toBe("qa");
	});
});
