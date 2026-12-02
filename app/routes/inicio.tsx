import { useState } from "react";
import { data, useLoaderData } from "react-router";
import { Button, CtaBand, NavTabs, ResourceCard, ToolCard, useToast, type IconName } from "@zeluizr/react";
import { Hero } from "@zeluizr/blocks";
import { Faixa } from "~/components/estructura";
import { Terminal } from "~/components/terminal";
import { idiomaDe, textos, useTextos } from "~/i18n";
import {
	descripcionDe,
	esPlataforma,
	filtrar,
	marcaDe,
	PLATAFORMAS,
	rutaDe,
	type Herramienta,
	type Tipo
} from "~/lib/catalogo";
import { todosLosDatos } from "~/lib/datos.server";
import { env } from "~/lib/env.server";
import { etiquetasDe } from "~/lib/presentacion";
import type { Route } from "./+types/inicio";

const LISTAS = ["mcp", "agentes", "skills", "snippets"] as const;
type Lista = (typeof LISTAS)[number];

export function loader({ params, request }: Route.LoaderArgs) {
	const tipo = params.tipo as Lista | undefined;
	if (tipo !== undefined && !(LISTAS as readonly string[]).includes(tipo)) throw new Response(null, { status: 404 });
	const url = new URL(request.url);
	const parametro = url.searchParams.get("plataforma");
	const plataforma = esPlataforma(parametro) ? parametro : undefined;
	const idioma = idiomaDe(url.pathname);
	const datos = todosLosDatos();
	const herramientas = filtrar({ tipo, plataforma }).map((h) => ({
		...h,
		descripcion: descripcionDe(h, idioma),
		version: datos[h.slug]?.version ?? null
	}));
	return data({
		tipo: tipo ?? null,
		plataforma: plataforma ?? null,
		herramientas,
		url: `${env().APP_URL}${url.pathname}${url.search}`,
		base: env().APP_URL
	});
}

export function meta({ loaderData: d, location }: Route.MetaArgs) {
	if (!d) return [];
	const t = textos(idiomaDe(location.pathname));
	const lista = d.tipo ? t.listas[d.tipo as Lista] : null;
	const titulo = lista ? `${lista.titulo} · ${t.app.nombre}` : t.seo.inicio.titulo;
	const descripcion = lista ? lista.apoyo : t.seo.inicio.descripcion;
	const imagen = "https://assets.integram.me/marca/og/v1/dev.png";
	return [
		{ title: titulo },
		{ name: "description", content: descripcion },
		{ tagName: "link", rel: "canonical", href: d.url.replace(/\?.*$/, "") },
		{ property: "og:type", content: "website" },
		{ property: "og:title", content: titulo },
		{ property: "og:description", content: descripcion },
		{ property: "og:url", content: d.url },
		{ property: "og:image", content: imagen },
		{ property: "og:image:alt", content: titulo },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:image", content: imagen }
	];
}

type Fila = Herramienta & { version: string | null };

export default function Inicio() {
	const t = useTextos();
	const d = useLoaderData<typeof loader>();
	const lista = d.tipo ? t.listas[d.tipo as Lista] : null;
	return (
		<>
			{lista ? null : (
				<Hero
					eyebrow={t.hero.eyebrow}
					title={t.hero.titulo}
					description={t.hero.apoyo}
					cta={t.hero.cta}
					link={t.hero.enlace}
					aside={
						<Terminal
							titulo={t.hero.terminal.titulo}
							codigo={t.hero.terminal.codigo}
							copiar={t.copiar.copiar}
							copiado={t.copiar.copiado}
						/>
					}
					asideFramed={false}
				/>
			)}
			<Catalogo
				herramientas={d.herramientas}
				tipo={d.tipo as Tipo | null}
				plataforma={d.plataforma}
				titulo={lista?.titulo}
				apoyo={lista?.apoyo}
			/>
			{lista ? null : (
				<>
					<Faixa className="faixa--sin-arriba">
						<h2 className="sitio-h2">{t.lugares.titulo}</h2>
						<ul className="grade grade--3">
							{t.lugares.items.map((l) => (
								<li key={l.titulo}>
									<ResourceCard icon={l.icono as IconName} title={l.titulo} description={l.texto} link={l.enlace} />
								</li>
							))}
						</ul>
					</Faixa>
					<Faixa className="faixa--sin-arriba">
						<CtaBand title={t.tema.titulo} description={t.tema.apoyo} cta={t.tema.cta} />
					</Faixa>
				</>
			)}
		</>
	);
}

function Catalogo({
	herramientas,
	tipo,
	plataforma,
	titulo,
	apoyo
}: {
	herramientas: Fila[];
	tipo: Tipo | null;
	plataforma: string | null;
	titulo?: string;
	apoyo?: string;
}) {
	const t = useTextos();
	const toast = useToast();
	const [todas, setTodas] = useState(false);
	const base = tipo ? `/${tipo}` : "/";
	const pestanas = [
		{ label: t.catalogo.todas, href: base, current: plataforma === null },
		...PLATAFORMAS.map((p) => ({ label: t.plataformas[p], href: `${base}?plataforma=${p}`, current: plataforma === p }))
	];
	const recortar = !todas && herramientas.length > 4;
	return (
		<Faixa id="herramientas">
			<header className="encabezado">
				{titulo ? <h1 className="sitio-h1">{titulo}</h1> : <h2 className="sitio-h2">{t.catalogo.titulo}</h2>}
				<p className="sitio-cuerpo texto-suave">{apoyo ?? t.catalogo.apoyo}</p>
			</header>
			<NavTabs items={pestanas} aria-label={t.catalogo.pestanas} />
			{herramientas.length ? (
				<ul className={`grade grade--3 catalogo${recortar ? " catalogo--recortado" : ""}`}>
					{herramientas.map((h) => (
						<li key={h.slug}>
							<ToolCard
								copyLabel={t.copiar.copiar}
								copiedLabel={t.copiar.copiado}
								icon={h.icono as IconName}
								platform={marcaDe(h)}
								type={t.tipos[h.tipo]}
								name={h.nombre}
								description={h.descripcion}
								tags={etiquetasDe(h, h.version, t)}
								command={h.comando}
								onCopied={() => toast(t.toast.copiado)}
								link={{ href: rutaDe(h), label: t.catalogo.verDetalles }}
							/>
						</li>
					))}
				</ul>
			) : (
				<p className="sitio-cuerpo texto-suave">{t.catalogo.vacio}</p>
			)}
			{recortar ? (
				<Button variant="secundario" size="lg" className="catalogo__mas" onClick={() => setTodas(true)}>
					{t.catalogo.verTodas(herramientas.length)}
				</Button>
			) : null}
		</Faixa>
	);
}
