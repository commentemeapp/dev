import type { Config } from "@react-router/dev/config";

// SSR siempre: el servidor de producción es server.js (Express), no un sitio estático.
export default {
	ssr: true
} satisfies Config;
