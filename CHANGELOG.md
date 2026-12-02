# Changelog

Todos los cambios de dev. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las
versiones siguen [SemVer](https://semver.org/lang/es/).

## [1.5.6] - 2026-12-02

### Alterado

- `@zeluizr/blocks` 2.3.0: as páginas de erro usam as ilustrações redesenhadas no Figma (página 12), com movimento
  visível e sutil. `@zeluizr/react` 2.2.0: os logos de plataforma (`PlatformMark`, `PartnerSeal`) vêm do CDN da marca.

## [1.5.5] - 2026-12-02

### Removido

- `public/og.png`, `public/favicon.svg`, `public/capturas/adobe-commerce-snippets.webp`, `public/capturas/atacama-cielo-abierto.webp`, `public/capturas/atacama-noche-estrellada.webp`, `public/capturas/shopify-snippets.webp`, `public/capturas/tiendanube-snippets.webp`, `public/capturas/vtex-io-snippets.webp`: já vêm do CDN (`assets.integram.me`) desde a troca anterior, e nada mais os usava.

## [1.5.4] - 2026-12-02

### Corrigido

- Página curta: o rodapé fica sempre no fim da tela (o `<main>` estica até ele), sem tela branca embaixo.

## [1.5.3] - 2026-12-02

### Alterado

- O favicon, a imagem de compartilhar e as capturas do VS Code vêm do CDN da marca (`https://assets.integram.me`):
  `marca/commente/v1/favicon.svg`, `marca/og/v1/dev.png` e `imagenes/dev/v1/<nome>.webp`, em vez dos arquivos de
  `public/`.

## [1.5.2] - 2026-12-01

### Corrigido

- `@zeluizr/react` 2.1.1: o Logo de área «commente.me | dev» na proporção da Atacama Sans (a área em 21/28 da altura
  do logo) e sem cara de link.

## [1.5.1] - 2026-12-01

### Corrigido

- Compartilhar: `og:image:alt` (o título da página, no idioma dela) e `twitter:image` no início, nas ferramentas e na
  documentação da API. A Vista previa de enlaces do tools.integram.me apontava a falta.

## [1.5.0] - 2026-12-01

### Agregado

- `/api`: las docs de la API de integram.me (Figma 50.1 «Docs de la API»), con el índice, la autenticación, los
  webhooks, un ejemplo para copiar en la mono del sistema y la tabla de recursos. Contenido de ejemplo: los endpoints
  son los del diseño, no los del api. Solo en español, sin `/pt/api` ni `/en/api`; en el sitemap.

### Corregido

- En el celular, «Ver herramientas» del hero ocupa todo el ancho, como en el Figma 67.1.

## [1.4.0] - 2026-12-01

### Agregado

- Capturas reales de VS Code en la página de cada extensión, con los temas de commente.me: el archivo que deja el
  snippet en el Atacama Noche Estrellada (VTEX IO, Shopify, Adobe Commerce y Tiendanube) y, en la del Atacama Theme, el
  mismo código en Noche Estrellada y Cielo Abierto. Sección «Así se ve en VS Code», en los tres idiomas.

## [1.3.0] - 2026-12-01

### Cambiado

- La terminal del inicio con los colores del Atacama Noche Estrellada: fondo `#0B1724`, el `$` en azul claro, el pedido
  a Claude en amarillo y la herramienta del MCP en verde. «Copiar» copia solo los comandos, sin el `$`.

## [1.2.1] - 2026-12-01

### Cambiado

- El selector de idioma del pie dice «Español», sin «Chile». Solo el portugués lleva país (Português · Brasil); el
  inglés sigue como «English».

## [1.2.0] - 2026-11-30

### Agregado

- Marca de plataforma (Figma 12, 742:1268) en la tarjeta y en la cabecera de cada herramienta: el bloque con el color de
  la plataforma y el logo oficial de VTEX o Shopify, o el nombre de Adobe Commerce y Tiendanube. El Atacama Theme sigue
  con el ícono de tipo.
- El botón «Copiar» en el idioma de la página (Copiar, Copy).

### Cambiado

- `@zeluizr/react` y `@zeluizr/tokens` 2.1.0: el «dev» del logo de la cabecera queda en la línea de base de commente.me.

## [1.1.0] - 2026-11-30

### Agregado

- dev.commente.me en portugués de Brasil (`/pt`) y en inglés (`/en`), además del español (sin prefijo). Mismas páginas,
  con `hreflang`, `og:locale`, `lang` del HTML y el sitemap con las tres versiones. El selector del pie cambia de idioma
  y mantiene la página. Los textos están en `app/i18n/{es,pt,en}.ts` y las descripciones del catálogo en
  `descripcionPt` y `descripcionEn`. En pt, Tiendanube aparece como Nuvemshop.

### Pendiente

- Lo que se lee de los README (herramientas del servidor, «Pídelo así», cambios) sigue en español: los README son en
  español.

## [1.0.1] - 2026-11-30

### Corregido

- El favicon es el ladrillo de commente.me, el mismo de www.commente.me (salía el de la plantilla).

## [1.0.0] - 2026-11-30

### Agregado

- dev.commente.me: el catálogo de las 15 herramientas abiertas (página 67 del Figma). Inicio con el Hero, el filtro por plataforma
  y el botón «Ver las N herramientas» en el celular; listas `/mcp`, `/agentes`, `/skills` y `/snippets`; la página de cada
  herramienta con la instalación por cliente, las herramientas del servidor, «Pídelo así», los cambios y las relacionadas.
- `app/data/catalogo.json` como única fuente, y `npm run datos` para leer versiones, cambios y READMEs; el servidor los
  renueva una vez al día y, si algo falla, se queda con el último valor.
- Copiar un comando muestra «Copiado» y el toast «Comando copiado».
- SEO: title, description, canonical y Open Graph por página, `sitemap.xml` y `robots.txt` (solo `produccion` se indexa).
- Páginas de error con la Escena de error de `@zeluizr/blocks` 2.1.0 (página 68 del Figma): 400, 401, 403, 404, 429,
  500, 502, 503 y 504, con los textos en `app/i18n/es.ts`. Abajo, el código y el id de la solicitud (`X-Solicitud`), que
  también queda en el log de cada error. Las acciones cuyo destino todavía no existe (centro de ayuda, estado del
  servicio, entrar) no aparecen.
