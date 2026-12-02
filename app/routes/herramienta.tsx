import { data, useLoaderData } from "react-router";
import {
	AppLink,
	Badge,
	Breadcrumb,
	buttonClass,
	Card,
	CodeBlock,
	CopyField,
	Icon,
	PlatformMark,
	TabPanel,
	Tabs,
	ToolCard,
	useToast,
	type IconName
} from "@zeluizr/react";
import { Faixa } from "~/components/estructura";
import { idiomaDe, textos, useTextos } from "~/i18n";
import { capturasDe, TAMANO } from "~/lib/capturas";
import { buscar, descripcionDe, marcaDe, relacionadas, rutaDe, rutaDeTipo } from "~/lib/catalogo";
import { datosDe } from "~/lib/datos.server";
import type { Instalacion } from "~/lib/enriquecer";
import { env } from "~/lib/env.server";
import { bannerDe, etiquetasDe } from "~/lib/presentacion";
import type { Route } from "./+types/herramienta";

export function loader({ params, request }: Route.LoaderArgs) {
	const tipo = params.tipo ?? "tema";
	const h = buscar(tipo, params.slug);
	if (!h) throw new Response(null, { status: 404 });
	const idioma = idiomaDe(new URL(request.url).pathname);
	const d = datosDe(h);
	const otras = relacionadas(h).map((o) => ({
		...o,
		descripcion: descripcionDe(o, idioma),
		version: datosDe(o).version
	}));
	// A instalação lida do README; se ainda não houver, o comando do catálogo.
	const instalacion: Instalacion[] = d.instalacion.length
		? d.instalacion
		: [{ cliente: "Claude Code", comando: h.comando }];
	// A descrição longa vem do README (em es): em pt e en vale a do catálogo traduzida.
	const descripcionLarga = idioma === "es" ? d.descripcionLarga : null;
	return data({
		h: { ...h, descripcion: descripcionDe(h, idioma) },
		d: { ...d, descripcionLarga, instalacion },
		otras,
		capturas: capturasDe(h.slug),
		url: `${env().APP_URL}${new URL(request.url).pathname}`
	});
}

export function meta({ loaderData: d, location }: Route.MetaArgs) {
	if (!d) return [];
	const t = textos(idiomaDe(location.pathname));
	const titulo = t.seo.herramienta(d.h.nombre);
	const descripcion = d.d.descripcionLarga ?? d.h.descripcion;
	return [
		{ title: titulo },
		{ name: "description", content: descripcion },
		{ tagName: "link", rel: "canonical", href: d.url },
		{ property: "og:type", content: "website" },
		{ property: "og:title", content: titulo },
		{ property: "og:description", content: descripcion },
		{ property: "og:url", content: d.url },
		{ property: "og:image", content: bannerDe(d.h.repo) },
		{ property: "og:image:alt", content: titulo },
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:image", content: bannerDe(d.h.repo) }
	];
}

export default function HerramientaPagina() {
	const t = useTextos();
	const { h, d, otras, capturas } = useLoaderData<typeof loader>();
	const toast = useToast();
	const copiado = () => toast(t.toast.copiado);
	const plataforma = h.plataformas[0] ? t.plataformas[h.plataformas[0]] : null;
	const migas = [
		{ label: t.herramienta.migas, href: "/" },
		...(h.tipo === "tema" ? [] : [{ label: t.listas[h.tipo].titulo, href: rutaDeTipo(h.tipo) }]),
		{ label: h.nombre }
	];
	const enlaceExterno = h.npm
		? { label: t.herramienta.verNpm, href: `https://www.npmjs.com/package/${h.npm}` }
		: h.marketplace && d.version
			? {
					label: t.herramienta.verMarketplace,
					href: `https://marketplace.visualstudio.com/items?itemName=${h.marketplace}`
				}
			: null;
	const total = d.herramientas.reduce((n, g) => n + g.herramientas.length, 0);
	return (
		<Faixa className="faixa--herramienta">
			<Breadcrumb items={migas} />

			<div className="dos-columnas dos-columnas--centro">
				<div className="presentacion">
					{marcaDe(h) ? (
						<PlatformMark platform={marcaDe(h)!} />
					) : (
						<span className="presentacion__icono">
							<Icon name={h.icono as IconName} size={40} family="pagina" />
						</span>
					)}
					<p className="sitio-eyebrow texto-marca">{[t.tipos[h.tipo], plataforma].filter(Boolean).join(" · ")}</p>
					<h1 className="sitio-h1">{h.nombre}</h1>
					<p className="sitio-cuerpo texto-suave">{d.descripcionLarga ?? h.descripcion}</p>
					<ul className="etiquetas">
						{[d.version ? `v${d.version}` : null, h.licencia, ...(d.etiquetas ?? [])].filter(Boolean).map((e) => (
							<li key={e}>
								<Badge tone="neutro">{e}</Badge>
							</li>
						))}
					</ul>
					<div className="acciones">
						<AppLink href={`https://github.com/${h.repo}`} className={buttonClass({ variant: "primario", size: "lg" })}>
							{t.herramienta.verGithub}
						</AppLink>
						{enlaceExterno ? (
							<AppLink href={enlaceExterno.href} className={buttonClass({ variant: "secundario", size: "lg" })}>
								{enlaceExterno.label}
							</AppLink>
						) : null}
					</div>
				</div>

				<Card className="instalacion">
					<h2 className="sitio-h3">{t.herramienta.instalacion}</h2>
					<Tabs
						items={d.instalacion.map((i) => ({ value: i.cliente, label: i.cliente }))}
						aria-label={t.herramienta.instalacion}
					>
						{d.instalacion.map((i) => (
							<TabPanel key={i.cliente} value={i.cliente} className="instalacion__panel">
								{i.comando ? (
									<CopyField
										value={i.comando}
										mono
										label={i.comando}
										onCopied={copiado}
										copyLabel={t.copiar.copiar}
										copiedLabel={t.copiar.copiado}
									/>
								) : null}
								{i.bloque ? (
									<CodeBlock
										title={i.bloque.titulo}
										code={i.bloque.codigo}
										copyLabel={t.copiar.copiar}
										copiedLabel={t.copiar.copiado}
									/>
								) : null}
								{i.nota ? <p className="app-cuerpo texto-suave">{i.nota}</p> : null}
							</TabPanel>
						))}
					</Tabs>
					{h.tipo === "mcp" ? <p className="app-cuerpo texto-suave">{t.herramienta.notaMcp}</p> : null}
				</Card>
			</div>

			{capturas.length ? (
				<section className="seccion">
					<header className="encabezado">
						<h2 className="sitio-h2">{t.herramienta.enVsCode.titulo}</h2>
						<p className="sitio-cuerpo texto-suave">
							{h.tipo === "tema" ? t.herramienta.enVsCode.tema : t.herramienta.enVsCode.snippets}
						</p>
					</header>
					<div className={capturas.length > 1 ? "capturas capturas--2" : "capturas"}>
						{capturas.map((c) => (
							<figure key={c.src} className="captura">
								<img
									src={c.src}
									alt={t.herramienta.enVsCode.alt(h.nombre, c.leyenda)}
									{...TAMANO}
									loading="lazy"
									decoding="async"
								/>
								<figcaption className="app-cuerpo texto-suave mono">{c.leyenda}</figcaption>
							</figure>
						))}
					</div>
				</section>
			) : null}

			{d.herramientas.length ? (
				<section className="seccion">
					<header className="encabezado">
						<h2 className="sitio-h2">{t.herramienta.herramientasDelServidor}</h2>
						<p className="sitio-cuerpo texto-suave">{t.herramienta.cuantasHerramientas(total)}</p>
					</header>
					<ul className="grade grade--3">
						{d.herramientas.map((g) => (
							<li key={g.grupo}>
								<Card className="grupo">
									<p className="sitio-eyebrow texto-marca">{g.grupo}</p>
									<dl className="grupo__lista">
										{g.herramientas.map((x) => (
											<div key={x.nombre} className="grupo__item">
												<dt className="mono">{x.nombre}</dt>
												<dd className="app-cuerpo texto-suave">{x.descripcion}</dd>
											</div>
										))}
									</dl>
								</Card>
							</li>
						))}
					</ul>
				</section>
			) : null}

			{d.ejemplos.length || d.cambios.length ? (
				<div className="dos-columnas">
					{d.ejemplos.length ? (
						<Card className="bloque">
							<h2 className="sitio-h3">{t.herramienta.pideloAsi}</h2>
							<p className="sitio-cuerpo texto-suave">{t.herramienta.pideloAsiApoyo}</p>
							<ul className="ejemplos">
								{d.ejemplos.slice(0, 4).map((e) => (
									<li key={e} className="ejemplo">
										<Icon name="chat" size={20} />
										<span>{e}</span>
									</li>
								))}
							</ul>
						</Card>
					) : null}
					<Card className="bloque">
						<h2 className="sitio-h3">{t.herramienta.cambios}</h2>
						{d.cambios.length ? (
							<ul className="cambios">
								{d.cambios.map((c) => (
									<li key={c.version} className="cambio">
										<Badge tone="info">{c.version}</Badge>
										<span className="app-cuerpo">{c.texto}</span>
									</li>
								))}
							</ul>
						) : (
							<p className="app-cuerpo texto-suave">{t.herramienta.sinCambios}</p>
						)}
						<AppLink href={`https://github.com/${h.repo}/releases`} className="enlace">
							{t.herramienta.verCambios}
						</AppLink>
					</Card>
				</div>
			) : null}

			{otras.length ? (
				<section className="seccion">
					<h2 className="sitio-h2">{plataforma ? t.herramienta.tambienPara(plataforma) : t.herramienta.tambien}</h2>
					<ul className="grade grade--3">
						{otras.map((o) => (
							<li key={o.slug}>
								<ToolCard
									copyLabel={t.copiar.copiar}
									copiedLabel={t.copiar.copiado}
									icon={o.icono as IconName}
									platform={marcaDe(o)}
									type={t.tipos[o.tipo]}
									name={o.nombre}
									description={o.descripcion}
									tags={etiquetasDe(o, o.version, t)}
									command={o.comando}
									onCopied={copiado}
									link={{ href: rutaDe(o), label: t.catalogo.verDetalles }}
								/>
							</li>
						))}
					</ul>
				</section>
			) : null}
		</Faixa>
	);
}
