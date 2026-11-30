import { reactRouter } from "@react-router/dev/vite";
import { existsSync } from "node:fs";
import { defineConfig } from "vite";

// El servidor de desarrollo lee process.env (app/lib/env.server.ts) y Vite no lo completa solo.
// Node lee el .env sin dependencias; en producción las variables vienen de la plataforma.
if (process.env.NODE_ENV !== "production" && existsSync(".env")) process.loadEnvFile(".env");

export default defineConfig({
	plugins: [reactRouter()],
	resolve: { tsconfigPaths: true }
});
