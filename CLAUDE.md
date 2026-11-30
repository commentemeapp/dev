# CLAUDE.md

dev.commente.me: a vitrine das ferramentas abertas da commente.me (servidores MCP, agentes e skills para Claude
Code, snippets para VS Code e o Atacama Theme). Repositório público `commentemeapp/dev`; README em espanhol.

## Fontes da verdade

- **Telas:** Figma «commente.me» (`rVP5Es1pvRWfo0D4MR0Wto`), página **67 · dev.commente.me**: 67.1 Inicio
  (`648:5662` e `648:6062`) e 67.2 Herramienta (`648:6180` e `648:6580`). Rotas no quadro 50.2.
- **Idiomas (30/11/2026):** es sem prefixo, `/pt` (Brasil) e `/en` (inglês genérico), as mesmas páginas (`app/routes.ts`
  repete o layout com `prefix`). Textos em `app/i18n/{es,pt,en}.ts` com o tipo `Textos` de `app/i18n/index.ts`; os hrefs
  dos dicionários não levam idioma: o `EnlaceRouter` põe o prefixo. Descrições do catálogo em `descripcionPt` e
  `descripcionEn`. O que vem dos README fica em espanhol.
- **Catálogo:** `app/data/catalogo.json`, à mão. O comando de instalação de cada ferramenta é conferido no README e
  no `package.json` do repositório dela, nunca copiado do Figma (o Figma tinha comandos supostos).
- **Peças:** só `@zeluizr/react` e `@zeluizr/blocks` (o bloco Hero é o mesmo de todos os sites). `app/app.css` é só
  arrumação com tokens.

## Comandos

```sh
npm run dev        # http://localhost:44180
npm run datos      # relê versões, cambios e READMEs para app/data/enriquecido.json
npm run check      # o gate: format:check + typecheck + Vitest + build
npm run test:e2e   # Playwright contra o build, escritorio e celular
```

Antes de pedir o OK para `main`: `npm run build` + `npm start` com `APP_URL=http://localhost:44181 PORT=44181`.

## Produção

Railway, projeto commente.me, serviço `dev.commente.me` (`7ad63166-bf33-4e20-b3be-ffeb04a071cf`), criado em 30/11/2026:
Railpack, `node server.js`, healthcheck `/healthz`, porta 8080, domínio `dev.commente.me`. Variáveis: `APP_URL`,
`APP_ENV=produccion`, `PORT`, `NPM_TOKEN` (referência a `${{"commente.me".NPM_TOKEN}}`) e `RAILPACK_INSTALL_CMD`. Fonte
ligada em 30/11/2026: `commentemeapp/dev`, branch `main`; **cada push em `main` publica** (v1.0.0 foi a primeira, deploy
SUCCESS). O DNS de dev.commente.me (CNAME e TXT `_railway-verify.dev` pedidos pelo Railway) depende do Ze.

## Armadilhas

- Os `@zeluizr/*` são privados: `npm ci` precisa de `NPM_TOKEN` (`.npmrc`).
- A API do GitHub sem token permite 60 consultas por hora; `npm run datos` faz ~30. Com `GITHUB_TOKEN`, sobe para 5.000.
  Se falhar, fica o valor anterior: nunca apagar o `enriquecido.json` à mão.
- O `app/data/enriquecido.json` é gerado (`JSON.stringify`) e fica fora do Prettier (`.prettierignore`); um build ou
  servidor local pode regravá-lo: confira o `git status` antes do commit.
- A renovação diária roda no próprio servidor (sem GitHub Actions: o Actions da org está bloqueado por cobrança).
