import { useEffect, useRef, useState } from "react";
import { Button } from "@zeluizr/react";

/**
 * O terminal do hero, com as cores do Atacama Noche Estrellada (o tema da commente.me para Warp e VS Code).
 * Decisão do Ze em 01/12/2026: fica só em dev.commente.me, não vira variante do CodeBlock do @zeluizr/react.
 *
 * Cada linha ganha a cor pelo começo: «$ » comando, «> » o pedido ao Claude, «● » a ferramenta do MCP; a linha
 * que começa com dois espaços continua a anterior; o resto é saída. «Copiar» leva só os comandos, sem o «$».
 */
type Tipo = "comando" | "pedido" | "ferramenta" | "salida" | "vacia";

const MARCAS: Record<string, Tipo> = { "$ ": "comando", "> ": "pedido", "● ": "ferramenta" };

function clasificar(codigo: string) {
	let anterior: Tipo = "salida";
	return codigo.split("\n").map((linea) => {
		if (linea.trim() === "") return { tipo: "vacia" as Tipo, marca: "", texto: "" };
		const marca = Object.keys(MARCAS).find((m) => linea.startsWith(m));
		if (marca) {
			anterior = MARCAS[marca] ?? "salida";
			return { tipo: anterior, marca: marca.trim(), texto: linea.slice(marca.length) };
		}
		if (linea.startsWith("  ") && anterior !== "comando") {
			const tipo: Tipo = anterior === "ferramenta" ? "salida" : anterior;
			return { tipo, marca: "", texto: linea, continua: true };
		}
		anterior = "salida";
		return { tipo: "salida" as Tipo, marca: "", texto: linea };
	});
}

export function Terminal({
	titulo,
	codigo,
	copiar,
	copiado
}: {
	titulo: string;
	codigo: string;
	copiar: string;
	copiado: string;
}) {
	const [hecho, setHecho] = useState(false);
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);
	const lineas = clasificar(codigo);
	const comandos = lineas
		.filter((l) => l.tipo === "comando")
		.map((l) => l.texto)
		.join("\n");

	return (
		<figure className="terminal-atacama">
			<figcaption className="terminal-atacama__cabecera">
				<span className="terminal-atacama__luces" aria-hidden="true">
					<i />
					<i />
					<i />
				</span>
				<span className="terminal-atacama__titulo">{titulo}</span>
				<Button
					variant="fantasma"
					size="sm"
					icon={hecho ? "check" : "copiar"}
					onClick={async () => {
						try {
							await navigator.clipboard?.writeText(comandos);
						} catch {
							/* sem permissão para a área de transferência: só o aviso visual */
						}
						setHecho(true);
						clearTimeout(timer.current);
						timer.current = setTimeout(() => setHecho(false), 2000);
					}}
				>
					{hecho ? copiado : copiar}
				</Button>
			</figcaption>
			<pre className="terminal-atacama__pre" tabIndex={0}>
				<code>
					{lineas.map((l, i) => (
						<span key={i} className={`terminal-atacama__linea terminal-atacama__linea--${l.tipo}`}>
							{l.marca ? <span className="terminal-atacama__marca">{l.marca} </span> : null}
							{l.texto}
							{"\n"}
						</span>
					))}
				</code>
			</pre>
		</figure>
	);
}
