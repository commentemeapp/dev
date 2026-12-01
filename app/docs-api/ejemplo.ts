import type { DocsApi } from "./tipos";

// Textos literais do quadro 50.1 «Docs de la API» (Figma `520:242`). Exemplo: os endpoints são os do Figma, não os
// do api; a documentação de verdade chega na fase dos apis.
export const DOCS_API: DocsApi = {
	nombre: "API de integram.me",
	indice: [
		{ ancla: "introduccion", titulo: "Introducción" },
		{ ancla: "autenticacion", titulo: "Autenticación" },
		{ ancla: "pedidos", titulo: "Pedidos" },
		{ ancla: "productos", titulo: "Productos" },
		{ ancla: "stock", titulo: "Stock" },
		{ titulo: "Clientes" },
		{ ancla: "webhooks", titulo: "Webhooks" },
		{ titulo: "Límites de uso" },
		{ titulo: "Cambios" }
	],
	titulo: "Conecta tu sistema con integram.me",
	apoyo:
		"Una API REST con JSON. Lees y escribes pedidos, productos y stock de todos tus canales en un solo lugar, y recibes webhooks cuando algo cambia.",
	bloques: [
		{
			ancla: "autenticacion",
			titulo: "Autenticación",
			lineas: [
				"Crea un token en Configuración > Integraciones.",
				"Envíalo en cada llamada: Authorization: Bearer <token>."
			]
		},
		{
			ancla: "webhooks",
			titulo: "Webhooks",
			lineas: [
				"pedido.creado, pedido.pagado, stock.cambiado y 14 más.",
				"Firmados con HMAC: verifica la firma antes de usarlos."
			]
		}
	],
	ejemplo: [
		"// Pedidos pagados de hoy",
		'const res = await fetch("https://api.integram.me/v1/pedidos?estado=pagado", {',
		"  headers: { Authorization: `Bearer ${token}` },",
		"});",
		"const pedidos = (await res.json()).filter((p) => p.total >= 30000);"
	].join("\n"),
	columnas: { metodo: "Método", ruta: "Ruta", descripcion: "Para que sirve" },
	recursos: [
		{
			ancla: "pedidos",
			metodo: "GET",
			ruta: "/v1/pedidos",
			descripcion: "Lista pedidos de todos los canales, con filtros por estado y fecha"
		},
		{ metodo: "GET", ruta: "/v1/pedidos/{id}", descripcion: "Un pedido con cliente, ítems, pago y despacho" },
		{
			ancla: "productos",
			metodo: "PUT",
			ruta: "/v1/productos/{sku}",
			descripcion: "Crea o actualiza un producto y lo publica en los canales activos"
		},
		{
			ancla: "stock",
			metodo: "PATCH",
			ruta: "/v1/stock/{sku}",
			descripcion: "Cambia el stock; se replica en menos de 1 minuto"
		},
		{ metodo: "POST", ruta: "/v1/webhooks", descripcion: "Suscribe una URL a uno o mas eventos" }
	]
};
