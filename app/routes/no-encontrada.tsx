// Qualquer caminho fora de app/routes.ts: a 404, desenhada pelo ErrorBoundary de app/routes/marco.tsx.
export function loader(): never {
	throw new Response(null, { status: 404 });
}

export default function NoEncontrada() {
	return null;
}
