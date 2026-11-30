import { expect, test } from "@playwright/test";
import { t } from "../app/i18n/es";

test("o início mostra o hero, o catálogo e copiar mostra o toast", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/");
	await expect(page.getByRole("heading", { level: 1, name: t.hero.titulo })).toBeVisible();
	const cartao = page.locator(".cm-tool-card").first();
	await cartao.getByRole("button", { name: "Copiar" }).click();
	await expect(cartao.getByRole("button", { name: "Copiado" })).toBeVisible();
	await expect(page.getByText(t.toast.copiado)).toBeVisible();
	await expect(page).toHaveURL(/\/$/);
});

test("a aba de plataforma troca só o parâmetro", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("link", { name: "Shopify", exact: true }).click();
	await expect(page).toHaveURL(/\?plataforma=shopify$/);
	await expect(page.locator(".cm-tool-card__nombre")).toContainText(["shopify-agents", "Snippets for Shopify"]);
});

test("a página da ferramenta e a 404", async ({ page }) => {
	await page.goto("/mcp/vtex-io-mcp");
	await expect(page.getByRole("heading", { level: 1, name: "vtex-io-mcp" })).toBeVisible();
	await expect(page.getByRole("tab", { name: "Codex" })).toBeVisible();
	const r = await page.goto("/mcp/nao-existe");
	expect(r?.status()).toBe(404);
	await expect(page.getByRole("heading", { level: 1, name: t.errores.paginas[404].titulo })).toBeVisible();
	await expect(page.getByText(/^Código 404 · Solicitud [0-9A-F]{4}-[0-9A-F]{4}$/)).toBeVisible();
	expect(r?.headers()["x-solicitud"]).toMatch(/^[0-9A-F]{4}-[0-9A-F]{4}$/);
});

for (const largura of [1920, 390]) {
	test(`sem rolagem horizontal em ${largura}`, async ({ page }) => {
		await page.setViewportSize({ width: largura, height: 900 });
		for (const caminho of ["/", "/mcp/vtex-io-mcp", "/tema"]) {
			await page.goto(caminho);
			const sobra = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(sobra, caminho).toBeLessThanOrEqual(0);
		}
	});
}

test("healthz, robots e sitemap", async ({ request }) => {
	expect((await request.get("/healthz")).status()).toBe(200);
	expect(await (await request.get("/sitemap.xml")).text()).toContain("/mcp/vtex-io-mcp");
	expect((await request.get("/robots.txt")).status()).toBe(200);
});
