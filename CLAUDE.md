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
- **Docs de la API (`/api`, v1.5.0):** quadro **50.1 «Docs de la API»** da página 50 · Desenvolvedores (`520:242`).
  **Conteúdo de exemplo até a fase dos apis:** textos e endpoints literais do Figma em `app/docs-api/ejemplo.ts`
  (formato em `app/docs-api/tipos.ts`); nada lê o api. Só em espanhol por agora: está em `SOLO_ES`
  (`app/i18n/index.ts`), sem hreflang, sem `/pt/api` nem `/en/api` (404), e o seletor de idioma do pé leva ao início
  do outro idioma. Fora do menu da cabecera (o Figma 67 tem só três itens).
- **Catálogo:** `app/data/catalogo.json`, à mão. O comando de instalação de cada ferramenta é conferido no README e
  no `package.json` do repositório dela, nunca copiado do Figma (o Figma tinha comandos supostos).
- **Peças:** só `@zeluizr/react` e `@zeluizr/blocks` (o bloco Hero é o mesmo de todos os sites). `app/app.css` é só
  arrumação com tokens.

## Diferenças com o Figma e com o kit

- 67.1: o terminal do hero é o Atacama Noche Estrellada (v1.3.0, decisão do Ze), não o bloco claro do Figma; o
  catálogo tem mais ferramentas que o Figma e os comandos vêm dos README; o seletor de idioma diz «Español» (v1.2.1).
- 67.1 celular: o Hero do kit estica os botões, mas `.cm-hero__texto` alinha ao início e a caixa das ações encolhe;
  `app/app.css` põe `.cm-hero__acciones { align-self: stretch }` para «Ver herramientas» ter a largura toda.
- 67.2 celular: o Breadcrumb do kit vira «‹ Servidores MCP» no celular (o Figma mostra a trilha inteira).
- 50.1: o exemplo de código é um `<pre>` do site em Noche (`--p-noche-900`), não o `CodeBlock` do kit (papel gris);
  a tabela é a `Table` do kit com linhas de 49 e colunas de 96/240 como no Figma. O código usa `--fonte-mono` (a mono
  do sistema no kit 2.x): sem as ligaduras do Figma (`=>`, `>=`). O item atual do índice em Cacto (`--p-cacto-700`),
  porque é a API do integram.me. Sem tela de celular no Figma: no celular o índice vira uma lista corrida em cima e a
  tabela rola de lado.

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
