// Servidor de producción. En desarrollo sirve `react-router dev`.
//
// Por qué no `react-router-serve`: no activa `trust proxy`. Detrás de un proxy que termina el
// TLS, la solicitud llega como http://, el navegador envía `Origin: https://...` y la
// verificación de origen de React Router rechaza todos los formularios.
import { createHash, randomBytes } from "node:crypto";
import { createRequestHandler } from "@react-router/express";
import compression from "compression";
import express from "express";

const PUERTO = Number(process.env.PORT ?? 3000);
const APP_URL = process.env.APP_URL;
if (!APP_URL) throw new Error("Falta la variable APP_URL");

const build = await import("./build/server/index.js");

const app = express();
app.disable("x-powered-by");
// Un salto: el proxy de la plataforma. Suyos son el X-Forwarded-Proto y el primer X-Forwarded-For.
app.set("trust proxy", 1);
app.use(compression());

// O id da solicitação que a Escena de error mostra no rodapé («Solicitud 7F3A-29C1»), para o suporte achar o caso
// no log. Vem do id da borda do Railway (curto e estável) ou, sem ele, é sorteado. Todo erro sai no log com ele.
app.use((req, res, next) => {
	const borde = req.get("x-railway-request-id") ?? null;
	const hex = (borde ? createHash("sha256").update(borde).digest("hex") : randomBytes(4).toString("hex")).slice(0, 8);
	const solicitud = `${hex.slice(0, 4)}-${hex.slice(4)}`.toUpperCase();
	req.headers["x-solicitud"] = solicitud;
	res.setHeader("X-Solicitud", solicitud);
	res.on("finish", () => {
		if (res.statusCode >= 400) {
			console.log(JSON.stringify({ solicitud, borde, metodo: req.method, ruta: req.path, estado: res.statusCode }));
		}
	});
	next();
});

// Los archivos de /assets llevan hash en el nombre: se guardan en caché por un año sin revalidar.
app.use("/assets", express.static("build/client/assets", { immutable: true, maxAge: "1y" }));
app.use(express.static("build/client", { maxAge: "1h" }));

app.all(
	"/{*ruta}",
	createRequestHandler({
		// El dominio público entra como origen aceptado por si un proxy intermedio reescribe el host.
		// La verificación propia de app/root.tsx compara con la misma APP_URL.
		build: { ...build, allowedActionOrigins: [new URL(APP_URL).host] },
		mode: process.env.NODE_ENV
	})
);

const servidor = app.listen(PUERTO, () => {
	console.log(`Servidor escuchando en el puerto ${PUERTO}`);
});

// Cierre limpio: la plataforma manda SIGTERM antes de cortar. Se deja de aceptar conexiones, se
// terminan las que están en curso y se sale; si algo se cuelga, a los 10 s se sale igual.
for (const senal of ["SIGTERM", "SIGINT"]) {
	process.once(senal, () => {
		console.log(`Señal ${senal} recibida, cerrando`);
		servidor.close(() => process.exit(0));
		setTimeout(() => process.exit(1), 10_000).unref();
	});
}
