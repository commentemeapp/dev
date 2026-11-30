import { env } from "~/lib/env.server";

// Só a produção se deixa indexar; fora dela, tudo fechado (o middleware também manda o noindex).
export function loader() {
	const { APP_URL, APP_ENV } = env();
	const corpo =
		APP_ENV === "produccion"
			? `User-agent: *\nAllow: /\n\nSitemap: ${APP_URL}/sitemap.xml\n`
			: "User-agent: *\nDisallow: /\n";
	return new Response(corpo, {
		headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" }
	});
}
