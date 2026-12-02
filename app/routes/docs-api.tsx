import { useLocation, useLoaderData } from "react-router";
import { Card, Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@zeluizr/react";
import { DOCS_API } from "~/docs-api/ejemplo";
import { env } from "~/lib/env.server";
import { textos } from "~/i18n";
import type { Route } from "./+types/docs-api";

/**
 * 50.1 «Docs de la API» (Figma, página 50 · Desenvolvedores, `520:242`): o índice de 280 à esquerda e o início da
 * documentação. Só em espanhol por agora (sem /pt e /en). Conteúdo de exemplo até a fase dos apis
 * (app/docs-api/ejemplo.ts): nada aqui lê o api.
 */
export function loader({ request }: Route.LoaderArgs) {
	return { docs: DOCS_API, url: `${env().APP_URL}${new URL(request.url).pathname}`, base: env().APP_URL };
}

export function meta({ loaderData: d }: Route.MetaArgs) {
	if (!d) return [];
	const titulo = `${d.docs.nombre} · ${textos("es").app.nombre}`;
	return [
		{ title: titulo },
		{ name: "description", content: d.docs.apoyo },
		{ tagName: "link", rel: "canonical", href: d.url },
		{ property: "og:type", content: "website" },
		{ property: "og:title", content: titulo },
		{ property: "og:description", content: d.docs.apoyo },
		{ property: "og:url", content: d.url },
		{ property: "og:image", content: "https://assets.integram.me/marca/og/v1/dev.png" },
		{ property: "og:image:alt", content: titulo },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:image", content: "https://assets.integram.me/marca/og/v1/dev.png" }
	];
}

export default function DocsApiPagina() {
	const { docs } = useLoaderData<typeof loader>();
	const { hash } = useLocation();
	// O item atual do índice segue a âncora da URL; sem âncora, «Introducción».
	const actual = hash.slice(1) || "introduccion";
	const [comentario, ...codigo] = docs.ejemplo.split("\n");
	return (
		<div className="docs-api">
			<nav className="docs-api__indice" aria-label={docs.nombre}>
				<p className="docs-api__nombre">{docs.nombre}</p>
				<ul>
					{docs.indice.map((item) => (
						<li key={item.titulo}>
							{item.ancla ? (
								<a href={`#${item.ancla}`} aria-current={item.ancla === actual ? "location" : undefined}>
									{item.titulo}
								</a>
							) : (
								<span>{item.titulo}</span>
							)}
						</li>
					))}
				</ul>
			</nav>
			<article id="introduccion" className="docs-api__contenido">
				<header className="docs-api__encabezado">
					<h1 className="docs-api__titulo">{docs.titulo}</h1>
					<p className="docs-api__apoyo">{docs.apoyo}</p>
				</header>
				<div className="docs-api__bloques">
					{docs.bloques.map((b) => (
						<Card key={b.ancla} id={b.ancla} className="docs-api__bloque">
							<h2 className="docs-api__bloque-titulo">{b.titulo}</h2>
							{b.lineas.map((l) => (
								<p key={l}>{l}</p>
							))}
						</Card>
					))}
				</div>
				<pre className="docs-api__ejemplo">
					<code>
						<span className="docs-api__comentario">{comentario}</span>
						{"\n"}
						{codigo.slice(0, -1).join("\n")}
						{"\n"}
						<span className="docs-api__resaltado">{codigo.at(-1)}</span>
					</code>
				</pre>
				<Table className="docs-api__recursos">
					<TableHead>
						<TableRow>
							<TableHeaderCell>{docs.columnas.metodo}</TableHeaderCell>
							<TableHeaderCell>{docs.columnas.ruta}</TableHeaderCell>
							<TableHeaderCell>{docs.columnas.descripcion}</TableHeaderCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{docs.recursos.map((r) => (
							<TableRow key={`${r.metodo} ${r.ruta}`} id={r.ancla}>
								<TableCell className="docs-api__metodo">{r.metodo}</TableCell>
								<TableCell className="docs-api__ruta">{r.ruta}</TableCell>
								<TableCell variant="meta">{r.descripcion}</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</article>
		</div>
	);
}
