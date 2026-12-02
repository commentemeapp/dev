// Capturas reais do VS Code (01/12/2026), sempre com os temas da commente.me: o arquivo que o snippet gera, já
// preenchido, no Atacama Noche Estrellada; o Atacama Theme também no Cielo Abierto. Arquivos no CDN da marca
// (https://assets.integram.me/imagenes/dev/v1/), 1920×1058 em WebP.
// A legenda é o caminho do arquivo ou o nome do tema, igual nos três idiomas.

export type Captura = { src: string; leyenda: string };

const ANCHO = 1920;
const ALTO = 1058;
export const TAMANO = { width: ANCHO, height: ALTO } as const;

const CAPTURAS: Record<string, Captura[]> = {
	"vtex-io-snippets": [
		{ src: "https://assets.integram.me/imagenes/dev/v1/vtex-io-snippets.webp", leyenda: "store/blocks.jsonc" }
	],
	"shopify-snippets": [
		{ src: "https://assets.integram.me/imagenes/dev/v1/shopify-snippets.webp", leyenda: "sections/destacados.liquid" }
	],
	"adobe-commerce-snippets": [
		{
			src: "https://assets.integram.me/imagenes/dev/v1/adobe-commerce-snippets.webp",
			leyenda: "etc/adminhtml/system.xml"
		}
	],
	"tiendanube-snippets": [
		{ src: "https://assets.integram.me/imagenes/dev/v1/tiendanube-snippets.webp", leyenda: "sections/destacados.tpl" }
	],
	"atacama-theme": [
		{
			src: "https://assets.integram.me/imagenes/dev/v1/atacama-noche-estrellada.webp",
			leyenda: "Atacama Noche Estrellada"
		},
		{ src: "https://assets.integram.me/imagenes/dev/v1/atacama-cielo-abierto.webp", leyenda: "Atacama Cielo Abierto" }
	]
};

export function capturasDe(slug: string): Captura[] {
	return CAPTURAS[slug] ?? [];
}
