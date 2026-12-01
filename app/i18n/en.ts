// dev.commente.me interface copy in plain, generic English. Same shape as es.ts (the `Textos` type in ./index.ts
// checks it).
import type { Textos } from "./index";

const WWW = "https://www.commente.me";

const WORDS = [
	"Zero",
	"One",
	"Two",
	"Three",
	"Four",
	"Five",
	"Six",
	"Seven",
	"Eight",
	"Nine",
	"Ten",
	"Eleven",
	"Twelve",
	"Thirteen",
	"Fourteen",
	"Fifteen"
];

export const en: Textos = {
	app: {
		nombre: "dev.commente.me",
		descripcion:
			"MCP servers, agents and skills for Claude Code, VS Code snippets and the Atacama Theme: what we use to build stores on VTEX IO, Shopify, Adobe Commerce and Tiendanube, open source and MIT licensed."
	},
	menu: {
		etiqueta: "Main",
		items: [
			{ label: "Tools", href: "/" },
			{ label: "MCP servers", href: "/mcp" },
			{ label: "Agents and skills", href: "/agentes" }
		],
		cta: { label: "View on GitHub", href: "https://github.com/commentemeapp" },
		abrir: "Open menu",
		cerrar: "Close menu",
		logo: "commente.me dev, home"
	},
	hero: {
		eyebrow: "MCP servers, agents, skills and snippets",
		titulo: "What we use to build stores, open source.",
		apoyo:
			"Tools for VTEX IO, Shopify, Adobe Commerce and Tiendanube, in your editor, terminal and agent. MIT licensed.",
		cta: { label: "See the tools", href: "#herramientas" },
		enlace: { label: "View on npm", href: "https://www.npmjs.com/org/commenteme" },
		terminal: {
			titulo: "Terminal · Claude Code",
			codigo: [
				"$ claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
				"Added stdio MCP server vtex-io",
				"",
				"$ claude",
				"> Create a VTEX IO app called product-reviews",
				"  with the react, node and graphql builders",
				"",
				"● scaffold-vtex-app",
				"  manifest.json, react/, node/ and graphql/ ready"
			].join("\n")
		}
	},
	catalogo: {
		titulo: "Tools",
		apoyo: "Everything MIT licensed. Copy the command and get started.",
		pestanas: "Platforms",
		todas: "All",
		verTodas: (n: number) => `See all ${n} tools`,
		vacio: "No tools for this platform yet.",
		verDetalles: "View details"
	},
	lugares: {
		titulo: "A tool for every place you work.",
		items: [
			{
				icono: "codigo",
				titulo: "In the editor",
				texto: "Snippets and the Atacama Theme for VS Code. You type less and see what the team sees.",
				enlace: { label: "See snippets", href: "/snippets" }
			},
			{
				icono: "servidores-mcp",
				titulo: "In the terminal",
				texto: "MCP servers that give the assistant each platform's docs and APIs.",
				enlace: { label: "See MCP servers", href: "/mcp" }
			},
			{
				icono: "plugins-claude-code",
				titulo: "In the agent",
				texto: "Agents and skills for Claude Code that know VTEX IO, Shopify, Adobe Commerce and Tiendanube.",
				enlace: { label: "See agents and skills", href: "/agentes" }
			}
		]
	},
	tema: {
		titulo: "Atacama Theme, for VS Code and Warp.",
		apoyo: "Six themes in the colors of commente.me, integram.me and smlk.me, for day and night.",
		cta: { label: "Install the theme", href: "/tema" }
	},
	herramienta: {
		migas: "Tools",
		verGithub: "View on GitHub",
		verNpm: "View on npm",
		verMarketplace: "View on the Marketplace",
		instalacion: "Installation",
		notaMcp: "The client runs the server with npx, so there is nothing to install. Works with any stdio MCP client.",
		herramientasDelServidor: "Server tools",
		cuantasHerramientas: (n: number) =>
			`${WORDS[n] ?? String(n)} tools. The assistant picks which one to use based on what you ask.`,
		pideloAsi: "Ask like this",
		pideloAsiApoyo: "Restart the client and type what you need.",
		cambios: "Changes",
		sinCambios: "No published versions yet.",
		verCambios: "See all changes on GitHub",
		tambienPara: (plataforma: string) => `Also for ${plataforma}`,
		tambien: "Also in the editor",
		enVsCode: {
			titulo: "How it looks in VS Code",
			snippets:
				"The file the snippet writes, shown with Atacama Noche Estrellada. Type the prefix, press tab and the block is there.",
			tema: "The same code with Atacama Noche Estrellada and with Atacama Cielo Abierto.",
			alt: (nombre: string, leyenda: string) => `${nombre} in VS Code: ${leyenda}`
		}
	},
	listas: {
		mcp: {
			titulo: "MCP servers",
			apoyo: "They give the assistant each platform's docs and APIs, no keys needed."
		},
		agentes: {
			titulo: "Agents and skills",
			apoyo: "So Claude Code works with each platform's rules, like your team does."
		},
		skills: {
			titulo: "Skills",
			apoyo: "Each platform's rules, citing the official docs, for any agent."
		},
		snippets: {
			titulo: "VS Code snippets",
			apoyo: "You type less and the editor checks what the platform expects."
		}
	},
	tipos: {
		mcp: "MCP server",
		agentes: "Agents for Claude Code",
		skills: "Skills",
		snippets: "VS Code snippets",
		tema: "Theme for VS Code and Warp"
	},
	plataformas: {
		"vtex-io": "VTEX IO",
		shopify: "Shopify",
		"adobe-commerce": "Adobe Commerce",
		tiendanube: "Tiendanube"
	},
	etiquetas: {
		mcp: "Claude Code",
		agentes: "Claude Code",
		skills: "Claude",
		snippets: "VS Code",
		tema: ["VS Code", "Warp"]
	},
	toast: { copiado: "Command copied" },
	copiar: { copiar: "Copy", copiado: "Copied" },
	pie: {
		tagline: "Ecommerce and digital marketing agency.",
		columnas: [
			{
				title: "Our products",
				links: [
					{ label: "integram.me", href: "https://integram.me" },
					{ label: "smlk.me", href: "https://smlk.me" }
				]
			},
			{
				title: "Agency",
				links: [
					{ label: "Services", href: `${WWW}/servicios` },
					{ label: "About us", href: `${WWW}/nosotros` },
					{ label: "Contact", href: `${WWW}/contacto` }
				]
			},
			{
				title: "Legal",
				links: [
					{ label: "Privacy", href: `${WWW}/privacidad` },
					{ label: "Terms", href: `${WWW}/terminos` }
				]
			}
		],
		legal: "commente.me · 100% online agency · hablecon@commente.me",
		legales: [
			{ label: "Terms", href: `${WWW}/terminos` },
			{ label: "Privacy", href: `${WWW}/privacidad` },
			{ label: "Cookies", href: `${WWW}/privacidad` }
		],
		idiomas: [{ code: "en", label: "English" }],
		idioma: "Language"
	},
	seo: {
		inicio: {
			titulo: "dev.commente.me · Open source tools to build stores",
			descripcion:
				"MCP servers, agents and skills for Claude Code, VS Code snippets and the Atacama Theme. For VTEX IO, Shopify, Adobe Commerce and Tiendanube, MIT licensed."
		},
		herramienta: (nombre: string) => `${nombre} · dev.commente.me`
	},
	errores: {
		origenNoPermitido: "Origin not allowed",
		codigo: "Code",
		solicitud: "Request",
		estado: "status.commente.me",
		paginas: {
			400: {
				eyebrow: "Error 400 · We could not read the request",
				titulo: "That message arrived full of sand.",
				apoyo: "We could not read what you sent. Check the address or the form and try again.",
				cta: ["Go back", "atras"],
				enlace: ["Go to the home page", "inicio"]
			},
			401: {
				eyebrow: "Error 401 · You need to sign in",
				titulo: "To cross the desert, sign in first.",
				apoyo: "Your session is not open or it expired. Sign in and we will take you back to where you were.",
				cta: ["Sign in", "entrar"],
				enlace: ["Recover access", "recuperar"]
			},
			403: {
				eyebrow: "Error 403 · You do not have access",
				titulo: "This oasis is private.",
				apoyo:
					"Your account does not have access to this part. If you think it should, ask whoever manages your account.",
				cta: ["Back to home", "inicio"],
				enlace: ["Contact support", "soporte"]
			},
			404: {
				eyebrow: "Error 404 · Page not found",
				titulo: "This page is a mirage.",
				apoyo: "It looked like it was here, but it was just heat. The link may be broken or the page may have moved.",
				cta: ["Back to home", "inicio"],
				enlace: ["Search the help center", "ayuda"]
			},
			429: {
				eyebrow: "Error 429 · Too many requests",
				titulo: "Slow down, the desert is long.",
				apoyo: "You made a lot of requests in a short time. Wait a minute and try again.",
				cta: ["Try again", "reintentar"],
				enlace: ["See service status", "estado"]
			},
			500: {
				eyebrow: "Error 500 · Something failed on our side",
				titulo: "We got caught in a sandstorm.",
				apoyo: "Something failed on our side, not yours. We already got the alert and we are looking into it.",
				cta: ["Try again", "reintentar"],
				enlace: ["See service status", "estado"]
			},
			502: {
				eyebrow: "Error 502 · A service responded badly",
				titulo: "The caravan got lost on the way.",
				apoyo: "A service we use did not respond properly. Try again in a few minutes.",
				cta: ["Try again", "reintentar"],
				enlace: ["See service status", "estado"]
			},
			504: {
				eyebrow: "Error 504 · A service did not respond in time",
				titulo: "Night fell while we waited for the answer.",
				apoyo: "A service took too long to respond. Try again in a few minutes.",
				cta: ["Try again", "reintentar"],
				enlace: ["See service status", "estado"]
			}
		},
		mantencion: (hora: string | null) => ({
			eyebrow: hora ? `Under maintenance · Back at ${hora}` : "Under maintenance",
			titulo: "We are sweeping the sand.",
			apoyo: hora
				? `We are doing scheduled maintenance until ${hora}, Chile time. Your store keeps selling in the meantime.`
				: "We are doing scheduled maintenance. Your store keeps selling in the meantime.",
			cta: ["See service status", "estado"] as const,
			enlace: ["Back to home", "inicio"] as const
		}),
		pieMantencion: (hora: string | null) => (hora ? `Maintenance · until ${hora}` : "Maintenance"),
		titulo: (estado: number) => (estado === 404 ? "Page not found" : `Error ${estado}`)
	}
};
