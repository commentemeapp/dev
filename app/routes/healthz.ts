// Healthcheck de la plataforma: 200 mientras el proceso atiende. El middleware de app/root.tsx
// corre antes y valida las variables de entorno, así que una configuración rota da 500 aquí y
// el despliegue no entra en servicio.
export function loader() {
	return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
