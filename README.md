<p align="center">
  <img src=".github/assets/banner.png" width="100%" alt="dev.commente.me · Lo que usamos para construir tiendas, abierto.">
</p>

# dev.commente.me

**La vitrina de las herramientas abiertas de la commente.me: servidores MCP, agentes y skills para Claude Code, snippets para VS Code y el Atacama Theme.**

## Instalación

```bash
git clone https://github.com/commentemeapp/dev.git
cd dev
export NPM_TOKEN=…   # token de lectura de los paquetes @zeluizr/*
npm ci
cp .env.example .env
npm run dev          # http://localhost:44180
```

| variable       | para que                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------- |
| `APP_URL`      | URL pública, sin barra final: enlaces absolutos, canonical, sitemap y el origen de los formularios |
| `APP_ENV`      | `desarrollo`, `qa` o `produccion`; solo `produccion` se deja indexar                               |
| `PORT`         | puerto de `npm start`; la plataforma suele definirlo                                               |
| `GITHUB_TOKEN` | opcional: sube el límite de la API de GitHub al leer versiones y cambios                           |
| `NPM_TOKEN`    | token de lectura de los paquetes privados `@zeluizr/*` (lo lee `.npmrc`)                           |

Ningún valor va en el repositorio: viven en Railway o en el `.env` local.

## Uso rápido

Para sumar una herramienta, agrégala a `app/data/catalogo.json` y corre `npm run datos`:

```json
{
	"tipo": "mcp",
	"slug": "vtex-io-mcp",
	"nombre": "vtex-io-mcp",
	"plataformas": ["vtex-io"],
	"descripcion": "Scaffolding de apps, Store Framework y 391 documentos de VTEX en tu editor, sin credenciales.",
	"repo": "commentemeapp/vtex-io-mcp",
	"npm": "@commenteme/vtex-io-mcp",
	"marketplace": null,
	"comando": "claude mcp add vtex-io -- npx -y @commenteme/vtex-io-mcp",
	"licencia": "MIT",
	"icono": "servidores-mcp"
}
```

La página nueva queda en `/mcp/vtex-io-mcp`, en el sitemap y en el catálogo del inicio.

## Que incluye

| ruta                                                                        | que muestra                                                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `/`                                                                         | el catálogo completo; `?plataforma=vtex-io`, `shopify`, `adobe-commerce` o `tiendanube` lo filtra      |
| `/mcp`, `/agentes`, `/skills`, `/snippets`                                  | el catálogo de un tipo (`/agentes` incluye las skills)                                                 |
| `/mcp/:slug`, `/agentes/:slug`, `/skills/:slug`, `/snippets/:slug`, `/tema` | la página de una herramienta: instalación por cliente, herramientas del servidor, ejemplos y cambios   |
| `/api`                                                                      | las docs de la API de integram.me (ejemplo: los endpoints todavía no son los del api; solo en español) |
| `/sitemap.xml`, `/robots.txt`, `/healthz`                                   | recursos para buscadores y el healthcheck de Railway                                                   |

## Por que existe

Las herramientas que usamos para construir tiendas en VTEX IO, Shopify, Adobe Commerce y Tiendanube son públicas y sin costo, pero estaban repartidas en quince repositorios. Este sitio las junta en un lugar, con el comando de instalación verdadero de cada una y la versión publicada al día.

## Documentación

### Stack

- [React Router 8](https://reactrouter.com) en modo framework, con SSR, y [Vite 8](https://vite.dev)
- `@zeluizr/react` y `@zeluizr/blocks` (Atacama 2.0), sin Tailwind; la fuente del sistema
- Express 5 en `server.js`, con `trust proxy` y cierre limpio con `SIGTERM`
- [Railway](https://railway.com) con Railpack, sin `Dockerfile` (`.railway/railway.ts`)

### Requisitos

- Node `>= 24` y npm
- `NPM_TOKEN` para instalar los `@zeluizr/*`

### Datos

`app/data/catalogo.json` es la única fuente: tipo, slug, nombre, plataformas, descripción, repositorio, paquete npm, id del Marketplace, comando de instalación y licencia. Lo que cambia con cada versión se lee de afuera:

- la versión, del registry de npm, del Marketplace de VS Code o de la última release de GitHub;
- los «Cambios», de las GitHub Releases;
- en los servidores MCP, la instalación por cliente, las herramientas del servidor y los ejemplos de «Pídelo así», del README de cada repositorio.

`npm run datos` guarda esa lectura en `app/data/enriquecido.json`, y el build la corre antes de compilar. En producción el servidor la renueva una vez al día, en segundo plano. Si una fuente no responde, queda el último valor guardado: la página nunca espera la lectura ni queda en blanco.

### Desarrollo

```bash
npm run dev          # http://localhost:44180
npm run datos        # relee versiones, cambios y READMEs
npm run check        # el gate: formato, tipos, Vitest y build
npm run test:e2e     # Playwright contra el build, en escritorio y celular
```

### Producción

```bash
npm run build
APP_URL=http://localhost:44181 APP_ENV=desarrollo PORT=44181 npm start
curl -i http://localhost:44181/healthz
```

Railway construye con Railpack desde `main`, arranca con `node server.js` y solo pone en el aire la versión que responde `/healthz`. Situación operativa: no verificada.

### Estructura

```text
app/
  data/catalogo.json       el catálogo, a mano
  data/enriquecido.json    la última lectura de versiones, cambios y READMEs
  i18n/es.ts               los textos de la interfaz
  lib/catalogo.ts          tipos, rutas y filtros
  lib/enriquecer.ts        lectura de npm, Marketplace, GitHub y READMEs
  lib/datos.server.ts      la renovación diaria en el servidor
  routes/                  inicio, herramienta, sitemap, robots, healthz
scripts/datos.ts           npm run datos
server.js                  servidor de producción
```

### Convenciones

- Tabulación, comillas dobles y punto y coma (Prettier); sin ESLint.
- Los textos de la interfaz, en `app/i18n/es.ts`; los colores, medidas e íconos, solo de `@zeluizr/*`.
- Conventional Commits; rama saliendo de `dev` y PR contra `dev`.

## Contribuir · Licencia

Issues y pull requests en [commentemeapp/dev](https://github.com/commentemeapp/dev). [MIT](./LICENSE).

---

Hecho por [commente.me](https://commente.me) · hablecon@commente.me
