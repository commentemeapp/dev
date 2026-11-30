import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";

// Las pruebas de interfaz corren contra el build y server.js, no contra `npm run dev`: así
// también se prueban la verificación de origen, los encabezados y lo que va a producción.
// El .env local completa lo que falte (por ejemplo, DATABASE_URL); lo de abajo tiene prioridad.
if (existsSync(".env")) process.loadEnvFile(".env");

const PUERTO = 4173;
const URL_BASE = `http://localhost:${PUERTO}`;

export default defineConfig({
	testDir: "e2e",
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: [["list"]],
	use: {
		baseURL: URL_BASE,
		locale: "es",
		trace: "retain-on-failure"
	},
	projects: [
		{ name: "escritorio", use: { ...devices["Desktop Chrome"] } },
		{ name: "celular", use: { ...devices["Pixel 7"] } }
	],
	webServer: {
		command: "npm run build && npm run start",
		url: `${URL_BASE}/healthz`,
		reuseExistingServer: !process.env.CI,
		timeout: 120_000,
		env: { NODE_ENV: "production", PORT: String(PUERTO), APP_URL: URL_BASE, APP_ENV: "desarrollo" }
	}
});
