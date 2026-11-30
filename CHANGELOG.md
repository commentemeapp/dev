# Changelog

Todos los cambios de dev. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las
versiones siguen [SemVer](https://semver.org/lang/es/).

## [Sin publicar]

### Agregado

- dev.commente.me: el catálogo de las 15 herramientas abiertas (página 67 del Figma). Inicio con el Hero, el filtro por plataforma
  y el botón «Ver las N herramientas» en el celular; listas `/mcp`, `/agentes`, `/skills` y `/snippets`; la página de cada
  herramienta con la instalación por cliente, las herramientas del servidor, «Pídelo así», los cambios y las relacionadas.
- `app/data/catalogo.json` como única fuente, y `npm run datos` para leer versiones, cambios y READMEs; el servidor los
  renueva una vez al día y, si algo falla, se queda con el último valor.
- Copiar un comando muestra «Copiado» y el toast «Comando copiado».
- SEO: title, description, canonical y Open Graph por página, `sitemap.xml` y `robots.txt` (solo `produccion` se indexa).
