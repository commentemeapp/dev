// Textos de la interfaz de dev.commente.me, en español de Chile con tuteo, copiados del Figma (página
// 67). Es el idioma base: pt.ts (Brasil) y en.ts (inglés genérico) tienen el mismo formato (tipo `Textos`
// de ./index.ts). Los nombres de las herramientas y los comandos salen de app/data/catalogo.json.
import type { Plataforma, Tipo } from "~/lib/catalogo";

const WWW = "https://www.commente.me";

/** As ações da Escena de error: link (se o destino existir) ou botão («reintentar», «atras»). */
export type AccionDeError = "inicio" | "reintentar" | "atras" | "ayuda" | "estado" | "entrar" | "recuperar" | "soporte";

export interface TextoDeError {
	eyebrow: string;
	titulo: string;
	apoyo: string;
	cta: readonly [string, AccionDeError];
	enlace: readonly [string, AccionDeError];
}

export const es = {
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
		tambien: "También en el editor",
		enVsCode: {
			titulo: "Así se ve en VS Code",
			snippets:
				"El archivo que deja el snippet, con el Atacama Noche Estrellada. Escribes el prefijo, das tab y queda el bloque.",
			tema: "El mismo código con el Atacama Noche Estrellada y con el Atacama Cielo Abierto.",
			alt: (nombre: string, leyenda: string) => `${nombre} en VS Code: ${leyenda}`
		}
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
	copiar: { copiar: "Copiar", copiado: "Copiado" },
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
		idiomas: [{ code: "es", label: "Español" }],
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
	// Escena de error (Figma 68): textos copiados do Figma. A ação é [texto, destino]; o destino vira link ou botão
	// em app/components/escena-de-error.tsx, e não aparece enquanto não existe.
	errores: {
		origenNoPermitido: "Origen no permitido",
		codigo: "Código",
		solicitud: "Solicitud",
		estado: "status.commente.me",
		paginas: {
			400: {
				eyebrow: "Error 400 · No pudimos leer la solicitud",
				titulo: "Ese mensaje llegó lleno de arena.",
				apoyo: "No pudimos leer lo que enviaste. Revisa la dirección o el formulario y prueba de nuevo.",
				cta: ["Volver atrás", "atras"],
				enlace: ["Ir al inicio", "inicio"]
			},
			401: {
				eyebrow: "Error 401 · Tienes que entrar",
				titulo: "Para cruzar el desierto, primero entra.",
				apoyo: "Tu sesión no está abierta o venció. Entra y te llevamos de vuelta a donde estabas.",
				cta: ["Entrar", "entrar"],
				enlace: ["Recuperar el acceso", "recuperar"]
			},
			403: {
				eyebrow: "Error 403 · No tienes acceso",
				titulo: "Este oasis es privado.",
				apoyo: "Tu cuenta no tiene acceso a esta parte. Si crees que deberías, pídeselo a quien administra tu cuenta.",
				cta: ["Volver al inicio", "inicio"],
				enlace: ["Hablar con soporte", "soporte"]
			},
			404: {
				eyebrow: "Error 404 · Página no encontrada",
				titulo: "Esta página es un espejismo.",
				apoyo: "Parecía estar aquí, pero era puro calor. Puede que el enlace esté roto o que la página se haya movido.",
				cta: ["Volver al inicio", "inicio"],
				enlace: ["Buscar en el centro de ayuda", "ayuda"]
			},
			429: {
				eyebrow: "Error 429 · Demasiadas solicitudes",
				titulo: "Mas despacio, que el desierto es largo.",
				apoyo: "Hiciste muchas solicitudes en poco tiempo. Espera un minuto y vuelve a intentarlo.",
				cta: ["Intentar de nuevo", "reintentar"],
				enlace: ["Ver el estado del servicio", "estado"]
			},
			500: {
				eyebrow: "Error 500 · Falla de nuestro lado",
				titulo: "Nos agarró una tormenta de arena.",
				apoyo: "Algo falló de nuestro lado, no del tuyo. Ya nos llegó el aviso y lo estamos revisando.",
				cta: ["Intentar de nuevo", "reintentar"],
				enlace: ["Ver el estado del servicio", "estado"]
			},
			502: {
				eyebrow: "Error 502 · Un servicio respondió mal",
				titulo: "La caravana se perdió en el camino.",
				apoyo: "Un servicio que usamos no respondió bien. Prueba de nuevo en unos minutos.",
				cta: ["Intentar de nuevo", "reintentar"],
				enlace: ["Ver el estado del servicio", "estado"]
			},
			504: {
				eyebrow: "Error 504 · Un servicio no respondió a tiempo",
				titulo: "Se hizo de noche esperando la respuesta.",
				apoyo: "Un servicio tardó demasiado en responder. Prueba de nuevo en unos minutos.",
				cta: ["Intentar de nuevo", "reintentar"],
				enlace: ["Ver el estado del servicio", "estado"]
			}
		} satisfies Record<number, TextoDeError>,
		// 503: a hora de volta vem do erro (`throw data({ hasta: "14:00" }, { status: 503 })`); sem ela, o texto sem hora.
		mantencion: (hora: string | null): TextoDeError => ({
			eyebrow: hora ? `En mantención · Volvemos a las ${hora}` : "En mantención",
			titulo: "Estamos barriendo la arena.",
			apoyo: hora
				? `Hacemos una mantención programada hasta las ${hora}, hora de Chile. Tu tienda sigue vendiendo mientras tanto.`
				: "Hacemos una mantención programada. Tu tienda sigue vendiendo mientras tanto.",
			cta: ["Ver el estado del servicio", "estado"],
			enlace: ["Volver al inicio", "inicio"]
		}),
		pieMantencion: (hora: string | null) => (hora ? `Mantención · hasta las ${hora}` : "Mantención"),
		titulo: (estado: number) => (estado === 404 ? "Página no encontrada" : `Error ${estado}`)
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
