# profmatheus.com

Acervo de Direito e Tecnologia migrado de WordPress para Astro, com preservação de URLs, datas originais e mídias. O site é estático e usa Pagefind para busca no navegador. Os testes cobrem rotas, redirecionamentos, RSS e sitemap.

## Estado atual

A migração do WordPress para Astro foi **concluída e publicada em produção em 2026-12-28**. O site opera na Hostinger a partir da branch `publicacao` (com implantação automática ativa e CDN desativada), sem servidor de aplicação, banco de dados ativo, comentários ou plugins do WordPress.

- **Acervo publicado:** `796` publicações (`773` posts, `22` páginas importadas e `1` página institucional nativa em `/aviso-de-privacidade-geral/`).
- **Mídias e documentos:** `176` imagens otimizadas em `public/midia/` (WebP/GIF `<= 1600 px`, sem metadados EXIF/IPTC/XMP) e `25` documentos próprios sanitizados em `public/wp-content/uploads/`.
- **Navegação, índices e feeds:** `46` categorias, `1.481` tags canônicas (`57` aliases consolidados com `301`), `12` arquivos anuais (`2009`–`2020`), paginação do blog (`/blog/` e `/blog/page/2/`…`/31/`), busca local em `/buscar/` (Pagefind), `/rss.xml` (`30` posts mais recentes), `/sitemap.xml` (`1.351` URLs indexáveis) e `/robots.txt`.
- **Caráter de acervo:** o rodapé exibe o aviso discreto configurado em `ARCHIVE_NOTICE` (`src/lib/site.mjs`): *"Acervo de textos e publicações — mantido para consulta"*. Não há atualizações periódicas programadas, mas a estrutura suporta novas publicações futuras.

## Stack técnica e requisitos

- **Runtime:** Node.js `>= 22.23.4` (os workflows do GitHub Actions usam a série `22` em `ubuntu-24.04`).
- **Dependências (`package.json`):** `astro` `7.5.3` (saída estática, `trailingSlash: 'always'`, `markdown.syntaxHighlight: false`, processador Sätteri com `rawHtml: true`, schemas Zod via `astro/zod`), `tailwindcss` `4.3.5`, `@tailwindcss/vite` `4.3.5` e `@fontsource-variable/inter` `5.3.0` (WOFF2 locais nos subconjuntos latino e latino estendido).
- **Build, validação e ferramentas (`devDependencies`):** `typescript` `5.9.3`, `vite` `8.4.6`, `@astrojs/check` `0.9.12`, `pagefind` `1.6.0`, `playwright` `1.56.1`, `@mixmark-io/domino` `2.2.0`, `fast-xml-parser` `5.12.2`, `turndown` `7.2.5` e `yaml` `2.9.1`.

Instalação reprodutível pelo lockfile:

```sh
npm ci
npm exec -- playwright install chromium
```

Em Linux, caso faltem bibliotecas do navegador, execute `npm exec -- playwright install --with-deps chromium`. Para apontar para um Chromium já instalado no sistema, informe `CHROMIUM_PATH=/caminho/para/chromium npm run test:browser`.

Consulte a exceção documentada de auditoria (`S1.5-A`) em [Segurança e operação](docs/pendencias.md#segurança-e-operação) antes de alterar dependências. Mantenha `experimental.svgOptimizer` desativado.

## Estrutura do repositório

### Site e operação contínua

| Caminho | Responsabilidade |
| --- | --- |
| `astro.config.mjs`, `tsconfig.json` | Saída estática, domínio canônico, barra final, Tailwind e TypeScript estrito |
| `src/content.config.ts`, `src/content/` | Schemas Zod e coleções Markdown (`posts/` e `pages/`) |
| `src/data/taxonomias.json` | Rótulos canônicos de categorias, tags e mapa `tagAliases` para redirecionamentos `301` |
| `src/layouts/`, `src/pages/`, `src/styles/` | Layouts editoriais, rotas estáticas, endpoints (`/rss.xml`, `/sitemap.xml`, `/robots.txt`) e tokens dos temas claro/escuro |
| `src/components/`, `src/lib/`, `src/scripts/` | Cabeçalho, rodapé, alternador de tema, datas, rotas, taxonomias, RSS, sitemap e visitante HAST de imagens (`src/lib/markdown.mjs`) |
| `public/midia/`, `public/wp-content/uploads/` | Imagens otimizadas e documentos próprios sanitizados |
| `scripts/htaccess.mjs`, `scripts/gerar-htaccess.mjs` | Geração de `dist/.htaccess` com CSP (hashes SHA-256), HSTS, `COOP`/`CORP`, MIME, cache e regras `301`/`410`/`404` |
| `scripts/conferir-build.mjs`, `scripts/conferir-busca.mjs`, `scripts/conferir-servidor.mjs` | Conferência completa do build, validação em Chromium/Playwright e validação HTTP do servidor em produção |
| `scripts/*.test.mjs` | Suíte unitária Node (`npm test`) |
| `.github/workflows/` | CI (`ci.yml`), publicação automática (`publicar.yml`) e validação manual em produção (`conferir-servidor.yml`) |
| `dist/` | Saída estática compilada localmente (ignorada no Git da `main`) |

### Registro histórico da migração (`S9-3A`)

A migração foi concluída. Os utilitários e documentos abaixo permanecem no repositório exclusivamente como registro histórico e referência de auditoria, sem uso na operação rotineira do site:

- **Scripts históricos:** `scripts/importar-wordpress.mjs`, `scripts/importar-wordpress.test.mjs`, `scripts/preparar-midias.mjs`, `scripts/normalizar-tags.mjs` e `scripts/piloto.mjs`.
- **Documentos históricos da descoberta e migração:** `docs/arquitetura-e-design.md`, `docs/inventario-wordpress.md`, `docs/mapa-urls.md` e `docs/plano-migracao.md`.

## Como publicar um novo post ou página no futuro

### 1. Criar o arquivo Markdown

- **Novo post:** crie `src/content/posts/AAAA-MM-DD-slug.md` (a URL publicada será `/AAAA/MM/DD/slug/`). Omita `wordpressId` em textos novos.

```markdown
---
title: "Título do texto"
description: "Resumo opcional para metadados."
pubDate: "2027-02-10"
slug: "titulo-do-texto"
categories:
  - "protecao-de-dados"
tags:
  - "lgpd"
---

Corpo do texto em Markdown.
```

- **Nova página:** crie `src/content/pages/<caminho>.md` com `path` iniciando e terminando em `/` (cada segmento segue `^[a-z0-9_-]+$`, conforme `src/lib/page-route.mjs`).

```markdown
---
title: "Título da página"
description: "Resumo opcional."
pubDate: "2027-02-10"
path: "/nova-pagina/"
---

Corpo da página em Markdown.
```

Campos definidos em `src/content.config.ts`: `title` (string), `pubDate` (`AAAA-MM-DD`), `slug` (posts) ou `path` (páginas); opcionais `description`, `updatedAt` (`AAAA-MM-DD`), `draft` (`false` por padrão), `categories` e `tags` (posts).

### 2. Imagens e arquivos

- Coloque novas imagens otimizadas em `public/midia/` (`.webp` ou `.gif`, maior lado `<= 1600 px`, sem metadados EXIF/IPTC/XMP) e preencha o atributo `alt`.
- O visitante Sätteri (`src/lib/markdown.mjs`) só renderiza `<img>` apontando para `/midia/` na própria origem (adicionando `loading="lazy"` e `decoding="async"`). Imagens externas são convertidas em links de texto.

### 3. Nota operacional para a primeira publicação pós-migração

Conforme as decisões de encerramento (`S9-3A` / `S9-5A` / `S9-6A`), o validador `scripts/conferir-build.mjs` mantém as travas exatas de paridade do acervo migrado (contagens fixas de `796` publicações contra `archive`/`nativePages` em `scripts/piloto.mjs`, `2.370` HTMLs, `1.351` URLs no `sitemap.xml`, `31` páginas no blog, `12` anos, `46` categorias, `1.481` tags, `176` imagens, `25` documentos, `796` documentos no Pagefind e comparação do RSS contra `archive`).

Ao adicionar o primeiro novo post, nova página ou nova mídia no futuro:

1. Cadastre eventuais novas categorias ou tags em `src/data/taxonomias.json`.
2. Adapte `scripts/conferir-build.mjs` no mesmo PR para derivar as contagens, rotas esperadas e lista de posts do RSS diretamente dos arquivos em `src/content/` (em vez do catálogo congelado de `scripts/piloto.mjs`).

### 4. Validar e publicar

1. Rode localmente `npm run check`, `npm test`, `rm -rf -- dist && npm run build` e `npm run test:browser`.
2. Abra um PR para `main` e aguarde a aprovação da CI (`.github/workflows/ci.yml`).
3. Após o merge na `main`, o workflow `.github/workflows/publicar.yml` valida o build, sincroniza `dist/` (incluindo `.htaccess`) na branch `publicacao` e a Hostinger publica automaticamente em `https://profmatheus.com`.

## Comandos

| Comando | O que executa |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento do Astro |
| `npm run check` | Checagem de tipos e arquivos Astro (`astro check`) |
| `npm test` | Suíte de testes Node (`scripts/*.test.mjs`) |
| `npm run build` | `check` → `build:astro` → `build:search` → `build:htaccess` → `check:build` |
| `npm run build:astro` | Compilação estática em `dist/` |
| `npm run build:search` | Indexação da saída estática pelo Pagefind |
| `npm run build:htaccess` | Geração de `dist/.htaccess` a partir do HTML compilado |
| `npm run check:build` | Conferência estrutural, de rotas, segurança, mídias, higiene e busca em `dist/` |
| `npm run check:server` | Validação HTTP somente leitura contra servidor publicado (headers, `301`, `410`, `404`, MIME e cache) |
| `npm run test:browser` | Validação em Chromium/Playwright com a CSP gerada (temas, fontes, teclado, busca e responsividade) |
| `npm run preview` | Prévia local da saída compilada em `dist/` (sem regras Apache de `.htaccess`) |
| `npm run importar:wordpress` | *(Histórico da migração)* Importador WXR usado nas Sessões 3A/3B |

## Workflows do GitHub Actions

| Workflow | Gatilho | Papel |
| --- | --- | --- |
| `.github/workflows/ci.yml` | `pull_request` e `push` na `main` | Valida `npm ci`, `npm test`, build limpo (`npm run build`) e `npm run test:browser` em `ubuntu-24.04` com Node `22`. Permissão `contents: read`. |
| `.github/workflows/publicar.yml` | `push` na `main` (com `paths-ignore: ['docs/**', 'README.md']`) e `workflow_dispatch` | Repete toda a bateria de validação em `contents: read`, publica o artefato `dist/` (incluindo `.htaccess`) e sincroniza a branch `publicacao` via job isolado com `contents: write`. Alterações restritas a `README.md` ou `docs/**` **não** disparam publicação. |
| `.github/workflows/conferir-servidor.yml` | `workflow_dispatch` | Executa `npm run check:server` em modo somente leitura contra `https://profmatheus.com`, `http://profmatheus.com` e `https://www.profmatheus.com`. |

## Segurança, privacidade e hospedagem

- **Origem canônica:** `https://profmatheus.com`, com redirecionamento `301` em salto único de HTTP e `www.` preservando caminho e consulta.
- **Cabeçalhos e CSP (`dist/.htaccess`):** HSTS de 1 ano exclusivamente em HTTPS (sem `includeSubDomains` nem `preload`), CSP restrita à própria origem com `'wasm-unsafe-eval'` e hashes SHA-256 gerados no build (sem `'unsafe-inline'` nem `'unsafe-eval'`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin` e `Cross-Origin-Resource-Policy: same-origin`.
- **Privacidade:** sem rastreadores, cookies de monitoramento ou envio de termos de busca ao servidor (Pagefind roda localmente no navegador com `noWorker: true`). A preferência de tema claro/escuro fica apenas em `localStorage`.

## Documentação

- [Como trabalhamos](docs/como-trabalhamos.md)
- [Pendências e decisões vigentes](docs/pendencias.md)
- [Histórico](docs/historico.md)
- [Roteiro de homologação e rollback](docs/homologacao.md)
- [Arquitetura e design](docs/arquitetura-e-design.md) *(histórico da descoberta)*
- [Plano de migração](docs/plano-migracao.md) *(histórico da migração)*
- [Inventário do WordPress](docs/inventario-wordpress.md) *(histórico da migração)*
- [Mapa de URLs](docs/mapa-urls.md) *(histórico da migração)*

## Licenças

- **Código do site**, incluindo componentes, estilos, scripts e configurações: [MIT](LICENSE).
- **Textos e demais materiais autorais do acervo:** [CC BY-NC-ND 4.0](LICENSE-CONTEUDO.md).
- **Materiais de terceiros:** seguem os termos dos respectivos titulares.
