// Textos de la interfaz de dev.commente.me, en español de Chile con tuteo, copiados del Figma (página
// 67). pt y en entran después como diccionarios hermanos. Los nombres de las herramientas y los
// comandos salen de app/data/catalogo.json, no de aquí.
import type { Plataforma, Tipo } from "~/lib/catalogo";

const WWW = "https://www.commente.me";

export const t = {
	app: {
		nombre: "dev.commente.me",
		descripcion:
			"Servidores MCP, agentes y skills para Claude Code, snippets para VS Code y el Atacama Theme: lo que usamos para construir tiendas en VTEX IO, Shopify, Adobe Commerce y Tiendanube, abierto y con licencia MIT."
	},
	menu: {
		etiqueta: "Principal",
		items: [
			{ label: "Herramientas", href: "/" },
			{ label: "Servidores MCP", href: "/mcp" },
			{ label: "Agentes y skills", href: "/agentes" }
		],
		cta: { label: "Ver en GitHub", href: "https://github.com/commentemeapp" },
		abrir: "Abrir menú",
		cerrar: "Cerrar menú",
		logo: "commente.me dev, inicio"
	},
	hero: {
		eyebrow: "Servidores MCP, agentes, skills y snippets",
		titulo: "Lo que usamos para construir tiendas, abierto.",
		apoyo:
			"Herramientas para VTEX IO, Shopify, Adobe Commerce y Tiendanube, en el editor, la terminal y el agente. Con licencia MIT.",
		cta: { label: "Ver herramientas", href: "#herramientas" },
		enlace: { label: "Ver en npm", href: "https://www.npmjs.com/org/commenteme" },
		terminal: {
			titulo: "Terminal · Claude Code",
			codigo: [
				"$ claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
				"Added stdio MCP server vtex-io",
				"",
				"$ claude",
				"> Crea una app VTEX IO llamada product-reviews",
				"  con los builders react, node y graphql",
				"",
				"● scaffold-vtex-app",
				"  manifest.json, react/, node/ y graphql/ listos"
			].join("\n")
		}
	},
	catalogo: {
		titulo: "Herramientas",
		apoyo: "Todo con licencia MIT. Copia el comando y empieza.",
		pestanas: "Plataformas",
		todas: "Todas",
		verTodas: (n: number) => `Ver las ${n} herramientas`,
		vacio: "Todavía no hay herramientas para esta plataforma.",
		verDetalles: "Ver detalles"
	},
	lugares: {
		titulo: "Una herramienta para cada lugar donde trabajas.",
		items: [
			{
				icono: "codigo",
				titulo: "En el editor",
				texto: "Snippets y el Atacama Theme para VS Code. Escribes menos y ves lo mismo que el equipo.",
				enlace: { label: "Ver snippets", href: "/snippets" }
			},
			{
				icono: "servidores-mcp",
				titulo: "En la terminal",
				texto: "Servidores MCP que le dan al asistente la documentación y las APIs de cada plataforma.",
				enlace: { label: "Ver servidores MCP", href: "/mcp" }
			},
			{
				icono: "plugins-claude-code",
				titulo: "En el agente",
				texto: "Agentes y skills para Claude Code que conocen VTEX IO, Shopify, Adobe Commerce y Tiendanube.",
				enlace: { label: "Ver agentes y skills", href: "/agentes" }
			}
		]
	},
	tema: {
		titulo: "Atacama Theme, para VS Code y Warp.",
		apoyo: "Seis temas con los colores de commente.me, integram.me y smlk.me, de día y de noche.",
		cta: { label: "Instalar el tema", href: "/tema" }
	},
	herramienta: {
		migas: "Herramientas",
		verGithub: "Ver en GitHub",
		verNpm: "Ver en npm",
		verMarketplace: "Ver en el Marketplace",
		instalacion: "Instalación",
		notaMcp:
			"El cliente corre el servidor con npx, así que no hace falta instalar nada. Funciona con cualquier cliente MCP por stdio.",
		herramientasDelServidor: "Herramientas del servidor",
		cuantasHerramientas: (n: number) =>
			`${numeroEnPalabras(n)} herramientas. El asistente elige cuál usar según lo que pides.`,
		pideloAsi: "Pídelo así",
		pideloAsiApoyo: "Reinicia el cliente y escribe lo que necesitas.",
		cambios: "Cambios",
		sinCambios: "Todavía no hay versiones publicadas.",
		verCambios: "Ver todos los cambios en GitHub",
		tambienPara: (plataforma: string) => `También para ${plataforma}`,
		tambien: "También en el editor"
	},
	listas: {
		mcp: {
			titulo: "Servidores MCP",
			apoyo: "Le dan al asistente la documentación y las APIs de cada plataforma, sin claves."
		},
		agentes: {
			titulo: "Agentes y skills",
			apoyo: "Para que Claude Code trabaje con las reglas de cada plataforma, como tu equipo."
		},
		skills: {
			titulo: "Skills",
			apoyo: "Reglas de cada plataforma, con la documentación oficial citada, para cualquier agente."
		},
		snippets: {
			titulo: "Snippets para VS Code",
			apoyo: "Escribes menos y el editor valida lo que la plataforma espera."
		}
	} satisfies Record<Exclude<Tipo, "tema">, { titulo: string; apoyo: string }>,
	tipos: {
		mcp: "Servidor MCP",
		agentes: "Agentes para Claude Code",
		skills: "Skills",
		snippets: "Snippets para VS Code",
		tema: "Tema para VS Code y Warp"
	} satisfies Record<Tipo, string>,
	plataformas: {
		"vtex-io": "VTEX IO",
		shopify: "Shopify",
		"adobe-commerce": "Adobe Commerce",
		tiendanube: "Tiendanube"
	} satisfies Record<Plataforma, string>,
	etiquetas: {
		mcp: "Claude Code",
		agentes: "Claude Code",
		skills: "Claude",
		snippets: "VS Code",
		tema: ["VS Code", "Warp"]
	},
	toast: { copiado: "Comando copiado" },
	pie: {
		tagline: "Agencia de ecommerce y marketing digital.",
		columnas: [
			{
				title: "Nuestros productos",
				links: [
					{ label: "integram.me", href: "https://integram.me" },
					{ label: "smlk.me", href: "https://smlk.me" }
				]
			},
			{
				title: "Agencia",
				links: [
					{ label: "Servicios", href: `${WWW}/servicios` },
					{ label: "Nosotros", href: `${WWW}/nosotros` },
					{ label: "Contacto", href: `${WWW}/contacto` }
				]
			},
			{
				title: "Legal",
				links: [
					{ label: "Privacidad", href: `${WWW}/privacidad` },
					{ label: "Términos", href: `${WWW}/terminos` }
				]
			}
		],
		legal: "commente.me · Agencia 100% online · hablecon@commente.me",
		legales: [
			{ label: "Términos", href: `${WWW}/terminos` },
			{ label: "Privacidad", href: `${WWW}/privacidad` },
			{ label: "Cookies", href: `${WWW}/privacidad` }
		],
		idiomas: [{ code: "es", label: "Español · Chile" }],
		idioma: "Idioma"
	},
	seo: {
		inicio: {
			titulo: "dev.commente.me · Herramientas abiertas para construir tiendas",
			descripcion:
				"Servidores MCP, agentes y skills para Claude Code, snippets para VS Code y el Atacama Theme. Para VTEX IO, Shopify, Adobe Commerce y Tiendanube, con licencia MIT."
		},
		herramienta: (nombre: string) => `${nombre} · dev.commente.me`
	},
	errores: {
		titulo: "Algo salió mal",
		detalle: "No fue posible cargar esta página. Inténtalo de nuevo en unos instantes.",
		noEncontrada: "No encontramos esta página.",
		noEncontradaDetalle: "Puede que el enlace esté roto o que la página se haya movido.",
		accesoDenegado: "Acceso denegado",
		origenNoPermitido: "Origen no permitido",
		volver: "Volver al inicio",
		verHerramientas: "Ver herramientas"
	}
} as const;

const PALABRAS = [
	"Cero",
	"Una",
	"Dos",
	"Tres",
	"Cuatro",
	"Cinco",
	"Seis",
	"Siete",
	"Ocho",
	"Nueve",
	"Diez",
	"Once",
	"Doce",
	"Trece",
	"Catorce",
	"Quince"
];

/** «Nueve herramientas», como en el Figma; de 16 en adelante, el número. */
export function numeroEnPalabras(n: number): string {
	return PALABRAS[n] ?? String(n);
}
