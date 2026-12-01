// O formato da tela 50.1 «Docs de la API» (Figma, página 50 · Desenvolvedores). Conteúdo de exemplo até a fase
// dos apis: quando a documentação vier do api, este é o contrato que a tela espera.

export type Metodo = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ItemDelIndice {
	/** Âncora da seção nesta página; sem âncora, o item ainda não tem conteúdo e fica como texto. */
	ancla?: string;
	titulo: string;
}

export interface Bloque {
	ancla: string;
	titulo: string;
	lineas: string[];
}

export interface Recurso {
	ancla?: string;
	metodo: Metodo;
	ruta: string;
	descripcion: string;
}

export interface DocsApi {
	/** Título do índice: «API de integram.me». */
	nombre: string;
	indice: ItemDelIndice[];
	titulo: string;
	apoyo: string;
	bloques: Bloque[];
	/** O exemplo pronto para copiar; a primeira linha é o comentário. */
	ejemplo: string;
	columnas: { metodo: string; ruta: string; descripcion: string };
	recursos: Recurso[];
}
