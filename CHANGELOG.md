# Changelog

Todos los cambios de dev. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las
versiones siguen [SemVer](https://semver.org/lang/es/).

## [1.1.0] - 2026-11-30

### Agregado

- dev.commente.me en portugués de Brasil (`/pt`) y en inglés (`/en`), además del español (sin prefijo). Mismas páginas,
  con `hreflang`, `og:locale`, `lang` del HTML y el sitemap con las tres versiones. El selector del pie cambia de idioma
  y mantiene la página. Los textos están en `app/i18n/{es,pt,en}.ts` y las descripciones del catálogo en
  `descripcionPt` y `descripcionEn`. En pt, Tiendanube aparece como Nuvemshop.

### Pendiente

- El botón «Copiar» sigue en español en pt y en hasta publicar `@zeluizr/react` 2.1.0 (trae `copyLabel`).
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
