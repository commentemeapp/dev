import { expect, test } from "@playwright/test";
import { es as t } from "../app/i18n/es";
import { en } from "../app/i18n/en";
import { pt } from "../app/i18n/pt";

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
		for (const caminho of ["/", "/mcp/vtex-io-mcp", "/tema", "/api"]) {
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

test("pt e en: a mesma página no idioma, com hreflang e o seletor no pé", async ({ page }) => {
	await page.goto("/pt/mcp");
	await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
	await expect(page.getByRole("heading", { level: 1, name: pt.listas.mcp.titulo })).toBeVisible();
	await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en\/mcp$/);
	// Os links internos levam o prefixo do idioma (no celular o menu está recolhido: olha o DOM).
	await expect(page.locator('a[href="/pt/agentes"]').first()).toBeAttached();
	await expect(page.locator('a[href="/agentes"]')).toHaveCount(0);
	await page.goto("/en");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await expect(page.getByRole("heading", { level: 1, name: en.hero.titulo })).toBeVisible();
	// O «Copiar» do kit no idioma da página.
	await expect(page.getByRole("button", { name: en.copiar.copiar }).first()).toBeVisible();
	// Trocar de idioma no pé mantém a página.
	await page.goto("/en/mcp");
	await page.getByLabel(en.pie.idioma).selectOption("pt");
	await expect(page).toHaveURL(/\/pt\/mcp$/);
	const r = await page.goto("/en/nao-existe");
	expect(r?.status()).toBe(404);
	await expect(page.getByRole("heading", { level: 1, name: en.errores.paginas[404].titulo })).toBeVisible();
});

test("a 50.1 Docs de la API só em espanhol", async ({ page }) => {
	await page.goto("/api");
	await expect(page.getByRole("heading", { level: 1, name: "Conecta tu sistema con integram.me" })).toBeVisible();
	await expect(page.getByRole("cell", { name: "/v1/stock/{sku}" })).toBeVisible();
	await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
	const r = await page.goto("/pt/api");
	expect(r?.status()).toBe(404);
});
