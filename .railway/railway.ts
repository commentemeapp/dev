// Configuración del servicio en Railway (IaC). Reemplaza a railway.json: Railway dejó de leer
// Config as Code en servicios nuevos y lo apaga el 01-12-2026. La partial declara solo este
// servicio; las variables quedan en el panel de Railway.
//
// Antes del primer plan: el nombre del servicio tiene que ser el de Railway, y `source` tiene que
// apuntar al repositorio conectado. Sin `source`, el plan desconecta el servicio de GitHub.
//
//   railway config plan    revisar
//   railway config apply   aplicar
import { defineRailway, github, project, service } from "railway/iac";

export const partial = "dev.commente.me";

export default defineRailway(() => {
	const app = service("dev.commente.me", {
		// Sin CI en GitHub (Actions bloqueado en la org): no espera checks, como el smlk.me.
		source: github("commentemeapp/dev", { branch: "main", checkSuites: false }),
		build: { builder: "RAILPACK" },
		deploy: { restartPolicyMaxRetries: 5 }, // el reinicio ON_FAILURE es el predeterminado de Railway
		start: "node server.js",
		healthcheck: "/healthz",
		healthcheckTimeout: 120
	});

	return project("commente.me", {
		variables: { managed: false },
		resources: [app]
	});
});
