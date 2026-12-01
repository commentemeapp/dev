// Textos da interface de dev.commente.me em português do Brasil, com «você». Mesmo formato do es.ts (o tipo
// `Textos` de ./index.ts cobra). Tiendanube aparece como Nuvemshop, o nome dela no Brasil.
import type { Textos } from "./index";

const WWW = "https://www.commente.me";

const PALAVRAS = [
	"Zero",
	"Uma",
	"Duas",
	"Três",
	"Quatro",
	"Cinco",
	"Seis",
	"Sete",
	"Oito",
	"Nove",
	"Dez",
	"Onze",
	"Doze",
	"Treze",
	"Catorze",
	"Quinze"
];

export const pt: Textos = {
	app: {
		nombre: "dev.commente.me",
		descripcion:
			"Servidores MCP, agentes e skills para o Claude Code, snippets para o VS Code e o Atacama Theme: o que usamos para construir lojas em VTEX IO, Shopify, Adobe Commerce e Nuvemshop, aberto e com licença MIT."
	},
	menu: {
		etiqueta: "Principal",
		items: [
			{ label: "Ferramentas", href: "/" },
			{ label: "Servidores MCP", href: "/mcp" },
			{ label: "Agentes e skills", href: "/agentes" }
		],
		cta: { label: "Ver no GitHub", href: "https://github.com/commentemeapp" },
		abrir: "Abrir menu",
		cerrar: "Fechar menu",
		logo: "commente.me dev, início"
	},
	hero: {
		eyebrow: "Servidores MCP, agentes, skills e snippets",
		titulo: "O que usamos para construir lojas, aberto.",
		apoyo:
			"Ferramentas para VTEX IO, Shopify, Adobe Commerce e Nuvemshop, no editor, no terminal e no agente. Com licença MIT.",
		cta: { label: "Ver ferramentas", href: "#herramientas" },
		enlace: { label: "Ver no npm", href: "https://www.npmjs.com/org/commenteme" },
		terminal: {
			titulo: "Terminal · Claude Code",
			codigo: [
				"$ claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
				"Added stdio MCP server vtex-io",
				"",
				"$ claude",
				"> Crie um app VTEX IO chamado product-reviews",
				"  com os builders react, node e graphql",
				"",
				"● scaffold-vtex-app",
				"  manifest.json, react/, node/ e graphql/ prontos"
			].join("\n")
		}
	},
	catalogo: {
		titulo: "Ferramentas",
		apoyo: "Tudo com licença MIT. Copie o comando e comece.",
		pestanas: "Plataformas",
		todas: "Todas",
		verTodas: (n: number) => `Ver as ${n} ferramentas`,
		vacio: "Ainda não há ferramentas para esta plataforma.",
		verDetalles: "Ver detalhes"
	},
	lugares: {
		titulo: "Uma ferramenta para cada lugar onde você trabalha.",
		items: [
			{
				icono: "codigo",
				titulo: "No editor",
				texto: "Snippets e o Atacama Theme para o VS Code. Você escreve menos e vê o mesmo que a equipe.",
				enlace: { label: "Ver snippets", href: "/snippets" }
			},
			{
				icono: "servidores-mcp",
				titulo: "No terminal",
				texto: "Servidores MCP que dão ao assistente a documentação e as APIs de cada plataforma.",
				enlace: { label: "Ver servidores MCP", href: "/mcp" }
			},
			{
				icono: "plugins-claude-code",
				titulo: "No agente",
				texto: "Agentes e skills para o Claude Code que conhecem VTEX IO, Shopify, Adobe Commerce e Nuvemshop.",
				enlace: { label: "Ver agentes e skills", href: "/agentes" }
			}
		]
	},
	tema: {
		titulo: "Atacama Theme, para o VS Code e o Warp.",
		apoyo: "Seis temas com as cores da commente.me, integram.me e smlk.me, de dia e de noite.",
		cta: { label: "Instalar o tema", href: "/tema" }
	},
	herramienta: {
		migas: "Ferramentas",
		verGithub: "Ver no GitHub",
		verNpm: "Ver no npm",
		verMarketplace: "Ver no Marketplace",
		instalacion: "Instalação",
		notaMcp:
			"O cliente roda o servidor com npx, então não é preciso instalar nada. Funciona com qualquer cliente MCP por stdio.",
		herramientasDelServidor: "Ferramentas do servidor",
		cuantasHerramientas: (n: number) =>
			`${PALAVRAS[n] ?? String(n)} ferramentas. O assistente escolhe qual usar conforme o que você pede.`,
		pideloAsi: "Peça assim",
		pideloAsiApoyo: "Reinicie o cliente e escreva o que você precisa.",
		cambios: "Mudanças",
		sinCambios: "Ainda não há versões publicadas.",
		verCambios: "Ver todas as mudanças no GitHub",
		tambienPara: (plataforma: string) => `Também para ${plataforma}`,
		tambien: "Também no editor",
		enVsCode: {
			titulo: "Assim fica no VS Code",
			snippets:
				"O arquivo que o snippet gera, com o Atacama Noche Estrellada. Você digita o prefixo, aperta tab e o bloco aparece.",
			tema: "O mesmo código com o Atacama Noche Estrellada e com o Atacama Cielo Abierto.",
			alt: (nombre: string, leyenda: string) => `${nombre} no VS Code: ${leyenda}`
		}
	},
	listas: {
		mcp: {
			titulo: "Servidores MCP",
			apoyo: "Dão ao assistente a documentação e as APIs de cada plataforma, sem chaves."
		},
		agentes: {
			titulo: "Agentes e skills",
			apoyo: "Para o Claude Code trabalhar com as regras de cada plataforma, como a sua equipe."
		},
		skills: {
			titulo: "Skills",
			apoyo: "As regras de cada plataforma, com a documentação oficial citada, para qualquer agente."
		},
		snippets: {
			titulo: "Snippets para o VS Code",
			apoyo: "Você escreve menos e o editor valida o que a plataforma espera."
		}
	},
	tipos: {
		mcp: "Servidor MCP",
		agentes: "Agentes para o Claude Code",
		skills: "Skills",
		snippets: "Snippets para o VS Code",
		tema: "Tema para o VS Code e o Warp"
	},
	plataformas: {
		"vtex-io": "VTEX IO",
		shopify: "Shopify",
		"adobe-commerce": "Adobe Commerce",
		tiendanube: "Nuvemshop"
	},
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
		tagline: "Agência de ecommerce e marketing digital.",
		columnas: [
			{
				title: "Nossos produtos",
				links: [
					{ label: "integram.me", href: "https://integram.me" },
					{ label: "smlk.me", href: "https://smlk.me" }
				]
			},
			{
				title: "Agência",
				links: [
					{ label: "Serviços", href: `${WWW}/servicios` },
					{ label: "Sobre nós", href: `${WWW}/nosotros` },
					{ label: "Contato", href: `${WWW}/contacto` }
				]
			},
			{
				title: "Legal",
				links: [
					{ label: "Privacidade", href: `${WWW}/privacidad` },
					{ label: "Termos", href: `${WWW}/terminos` }
				]
			}
		],
		legal: "commente.me · Agência 100% online · hablecon@commente.me",
		legales: [
			{ label: "Termos", href: `${WWW}/terminos` },
			{ label: "Privacidade", href: `${WWW}/privacidad` },
			{ label: "Cookies", href: `${WWW}/privacidad` }
		],
		idiomas: [{ code: "pt", label: "Português · Brasil" }],
		idioma: "Idioma"
	},
	seo: {
		inicio: {
			titulo: "dev.commente.me · Ferramentas abertas para construir lojas",
			descripcion:
				"Servidores MCP, agentes e skills para o Claude Code, snippets para o VS Code e o Atacama Theme. Para VTEX IO, Shopify, Adobe Commerce e Nuvemshop, com licença MIT."
		},
		herramienta: (nombre: string) => `${nombre} · dev.commente.me`
	},
	errores: {
		origenNoPermitido: "Origem não permitida",
		codigo: "Código",
		solicitud: "Solicitação",
		estado: "status.commente.me",
		paginas: {
			400: {
				eyebrow: "Erro 400 · Não conseguimos ler a solicitação",
				titulo: "Essa mensagem chegou cheia de areia.",
				apoyo: "Não conseguimos ler o que você enviou. Confira o endereço ou o formulário e tente de novo.",
				cta: ["Voltar", "atras"],
				enlace: ["Ir para o início", "inicio"]
			},
			401: {
				eyebrow: "Erro 401 · Você precisa entrar",
				titulo: "Para atravessar o deserto, primeiro entre.",
				apoyo: "A sua sessão não está aberta ou venceu. Entre e levamos você de volta para onde estava.",
				cta: ["Entrar", "entrar"],
				enlace: ["Recuperar o acesso", "recuperar"]
			},
			403: {
				eyebrow: "Erro 403 · Você não tem acesso",
				titulo: "Este oásis é privado.",
				apoyo: "A sua conta não tem acesso a esta parte. Se acha que deveria ter, peça a quem administra a conta.",
				cta: ["Voltar ao início", "inicio"],
				enlace: ["Falar com o suporte", "soporte"]
			},
			404: {
				eyebrow: "Erro 404 · Página não encontrada",
				titulo: "Esta página é uma miragem.",
				apoyo: "Parecia estar aqui, mas era só calor. O link pode estar quebrado ou a página pode ter mudado de lugar.",
				cta: ["Voltar ao início", "inicio"],
				enlace: ["Buscar na central de ajuda", "ayuda"]
			},
			429: {
				eyebrow: "Erro 429 · Solicitações demais",
				titulo: "Mais devagar, que o deserto é longo.",
				apoyo: "Você fez muitas solicitações em pouco tempo. Espere um minuto e tente de novo.",
				cta: ["Tentar de novo", "reintentar"],
				enlace: ["Ver o status do serviço", "estado"]
			},
			500: {
				eyebrow: "Erro 500 · Falha do nosso lado",
				titulo: "Pegamos uma tempestade de areia.",
				apoyo: "Algo falhou do nosso lado, não do seu. O aviso já chegou e estamos verificando.",
				cta: ["Tentar de novo", "reintentar"],
				enlace: ["Ver o status do serviço", "estado"]
			},
			502: {
				eyebrow: "Erro 502 · Um serviço respondeu mal",
				titulo: "A caravana se perdeu no caminho.",
				apoyo: "Um serviço que usamos não respondeu bem. Tente de novo em alguns minutos.",
				cta: ["Tentar de novo", "reintentar"],
				enlace: ["Ver o status do serviço", "estado"]
			},
			504: {
				eyebrow: "Erro 504 · Um serviço não respondeu a tempo",
				titulo: "Anoiteceu esperando a resposta.",
				apoyo: "Um serviço demorou demais para responder. Tente de novo em alguns minutos.",
				cta: ["Tentar de novo", "reintentar"],
				enlace: ["Ver o status do serviço", "estado"]
			}
		},
		mantencion: (hora: string | null) => ({
			eyebrow: hora ? `Em manutenção · Voltamos às ${hora}` : "Em manutenção",
			titulo: "Estamos varrendo a areia.",
			apoyo: hora
				? `Fazemos uma manutenção programada até as ${hora}, horário do Chile. A sua loja continua vendendo enquanto isso.`
				: "Fazemos uma manutenção programada. A sua loja continua vendendo enquanto isso.",
			cta: ["Ver o status do serviço", "estado"] as const,
			enlace: ["Voltar ao início", "inicio"] as const
		}),
		pieMantencion: (hora: string | null) => (hora ? `Manutenção · até as ${hora}` : "Manutenção"),
		titulo: (estado: number) => (estado === 404 ? "Página não encontrada" : `Erro ${estado}`)
	}
};
