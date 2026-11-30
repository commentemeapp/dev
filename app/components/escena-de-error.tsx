import { ErrorScene, ILUSTRACION_POR_CODIGO, type ErrorSceneAction, type IlustracionDeError } from "@zeluizr/blocks";
import { isRouteErrorResponse, useRouteLoaderData } from "react-router";
import { useTextos, type AccionDeError, type TextoDeError, type Textos } from "~/i18n";

/**
 * Para onde vai cada ação da Escena de error (Figma 68). `null`: o destino ainda não existe (help.commente.me,
 * status.commente.me e o login do app não respondem em 30/11/2026), e a ação não aparece. Quando existir, é só
 * pôr o endereço aqui. «reintentar» e «atras» são botões.
 */
const DESTINOS: Record<AccionDeError, string | null> = {
	inicio: "/",
	reintentar: null,
	atras: null,
	ayuda: null,
	estado: null,
	entrar: null,
	recuperar: null,
	soporte: "mailto:hablecon@commente.me"
};

function accion([texto, tipo]: readonly [string, AccionDeError]): ErrorSceneAction | undefined {
	if (tipo === "reintentar") return { label: texto, onClick: () => window.location.reload() };
	if (tipo === "atras") return { label: texto, onClick: () => window.history.back() };
	const href = DESTINOS[tipo];
	return href ? { label: texto, href } : undefined;
}

/** Os textos do código; um código sem tela própria usa a da família (4xx → 400, 5xx → 500). */
function textoDe(t: Textos, estado: number, hora: string | null): TextoDeError {
	if (estado === 503) return t.errores.mantencion(hora);
	return t.errores.paginas[estado as keyof typeof t.errores.paginas] ?? t.errores.paginas[estado >= 500 ? 500 : 400];
}

/** O código e a hora de volta (503) de um erro qualquer; o resto vira 500. */
export function leerError(error: unknown): { estado: number; hora: string | null } {
	if (!isRouteErrorResponse(error)) return { estado: 500, hora: null };
	const hora = typeof error.data?.hasta === "string" ? error.data.hasta : null;
	return { estado: error.status, hora };
}

/** A Escena de error com os textos do site e o id da solicitação (vem do loader do root). */
export function EscenaDeError({ estado, hora = null }: { estado: number; hora?: string | null }) {
	const raiz = useRouteLoaderData<{ solicitud?: string }>("root");
	const t = useTextos();
	const texto = textoDe(t, estado, hora);
	const ilustracion: IlustracionDeError = ILUSTRACION_POR_CODIGO[estado] ?? (estado >= 500 ? "tormenta" : "brujula");
	const pie =
		estado === 503
			? t.errores.pieMantencion(hora)
			: [
					`${t.errores.codigo} ${estado}`,
					raiz?.solicitud ? `${t.errores.solicitud} ${raiz.solicitud}` : null,
					DESTINOS.estado ? t.errores.estado : null
				]
					.filter(Boolean)
					.join(" · ");
	return (
		<ErrorScene
			illustration={ilustracion}
			eyebrow={texto.eyebrow}
			title={texto.titulo}
			description={texto.apoyo}
			cta={accion(texto.cta)}
			link={accion(texto.enlace)}
			footer={pie}
		/>
	);
}
