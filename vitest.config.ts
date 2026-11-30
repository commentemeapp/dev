import { defineConfig } from "vitest/config";

// Configuración propia, sin el plugin de React Router: las pruebas unitarias no lo necesitan.
export default defineConfig({
	resolve: { tsconfigPaths: true },
	test: {
		include: ["test/**/*.test.ts"],
		environment: "node"
	}
});
