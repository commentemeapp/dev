import { describe, expect, it } from "vitest";
import { iconNames } from "@zeluizr/icons";
import { CATALOGO, filtrar, relacionadas, rutaDe } from "~/lib/catalogo";

describe("catalogo.json", () => {
	it("slug único, ícone que existe e comando de instalação do tipo", () => {
		const slugs = new Set(CATALOGO.map((h) => h.slug));
		expect(slugs.size).toBe(CATALOGO.length);
		for (const h of CATALOGO) {
			expect(iconNames, h.slug).toContain(h.icono);
			expect(h.repo).toBe(`commentemeapp/${h.slug}`);
			const esperado = {
				mcp: /^claude mcp add \S+ -- npx -y @commenteme\//,
				agentes: /^\/plugin marketplace add commentemeapp\//,
				skills: /^npx skills add commentemeapp\//,
				snippets: /^ext install commenteme\./,
				tema: /^ext install commenteme\./
			}[h.tipo];
			expect(h.comando, h.slug).toMatch(esperado);
		}
	});

	it("texto público sem ¿, ¡, travessão nem emoji", () => {
		for (const h of CATALOGO) expect(h.descripcion, h.slug).not.toMatch(/[¿¡—–]|\p{Extended_Pictographic}/u);
	});

	it("rotas: /mcp/:slug, /agentes/:slug… e /tema", () => {
		expect(rutaDe({ tipo: "mcp", slug: "vtex-io-mcp" })).toBe("/mcp/vtex-io-mcp");
		expect(rutaDe({ tipo: "tema", slug: "atacama-theme" })).toBe("/tema");
	});

	it("filtros: «agentes» inclui as skills; a plataforma filtra", () => {
		expect(filtrar({ tipo: "agentes" }).map((h) => h.tipo)).toEqual(expect.arrayContaining(["agentes", "skills"]));
		expect(filtrar({ plataforma: "shopify" }).every((h) => h.plataformas.includes("shopify"))).toBe(true);
		expect(filtrar({}).length).toBe(CATALOGO.length);
	});

	it("relacionadas: até três, da mesma plataforma, sem a própria", () => {
		const h = CATALOGO[0]!;
		const r = relacionadas(h);
		expect(r.length).toBeLessThanOrEqual(3);
		expect(r.every((o) => o.slug !== h.slug && o.plataformas.includes(h.plataformas[0]!))).toBe(true);
	});
});
