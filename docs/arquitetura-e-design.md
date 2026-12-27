# Arquitetura e design

Este documento separa o que foi observado nas duas referências do que se propõe para o acervo. As revisões exatas estão no [histórico](historico.md). Nenhum componente do site foi implementado nesta etapa.

## Estrutura observada no DPO na Prática

`package.json`, `package-lock.json`, `astro.config.mjs` e `tsconfig.json` confirmam módulos ES, Node.js ≥ 22, Astro 5.18.2 com saída estática e `trailingSlash` em `always`, TypeScript 5.9.3 estrito, Vite 6.4.6 e Tailwind CSS 4.3.5 por `@tailwindcss/vite`. As versões citadas são as resolvidas no lockfile. A configuração desliga o realce de sintaxe e evita incorporar arquivos JS como URLs de dados.

| Local | Responsabilidade observada |
| --- | --- |
| `src/content.config.ts` e `src/content/{posts,pages}/` | Coleções de Markdown via glob, validação Zod e identificação por arquivo. |
| `src/layouts/Base.astro`, `src/components/` e `src/styles/global.css` | Estrutura comum, listagens, taxonomias e estilos. |
| `src/pages/` e `src/lib/` | Rotas, datas, slugs, Markdown, busca, citações, áudio, feeds e índices. |
| `public/` e `src/data/wp-redirects.json` | Arquivos estáticos e manifesto de aliases de artigos, páginas, categorias, tags e feeds. |
| `scripts/` e `.github/workflows/publicar.yml` | Importação, testes, geração e validação de artefatos, publicação. |

O importador usa `fast-xml-parser`, `@mixmark-io/domino`, `turndown` e `turndown-plugin-gfm`. Converte posts, registra páginas no relatório, trata imagens e gera dados de redirecionamento. O processamento de Markdown inclui `rehype-raw` e adaptação própria. A busca usa Pagefind 1.6.0. O RSS usa `@astrojs/rss`, a fonte local usa `@fontsource-variable/inter` e a validação inclui `@astrojs/check` e `yaml`.

### Comandos e publicação observados

| Comando | Comportamento |
| --- | --- |
| `npm ci` | Instala dependências conforme o lockfile. |
| `npm run importar:wp` | Invoca o importador WXR. É uma operação separada do build. |
| `npm run dev` e `npm run preview` | Iniciam o desenvolvimento e a prévia do resultado estático. |
| `npm test` | Executa testes nativos do Node para os scripts de teste. |
| `npm run build` | Em ordem, `astro check`, `astro build`, `pagefind --site dist`, geração do `.htaccess` e conferência de `dist/`. |

O GitHub Actions usa Ubuntu 24.04, checkout e setup-node v5, Node 22 e cache npm. PRs direcionados à `main`, pushes nela e execuções manuais acionam instalação, testes e build limpo. O verificador confere rotas, colisões, feeds, políticas e arquivos de saída. A publicação exige execução fora de PR na referência `main`. Sincroniza `dist/` com `publicacao` via rsync, removendo arquivos obsoletos e preservando o Git da branch. Só grava e envia um commit se houve diferença. A Hostinger acompanha `publicacao` pelo recurso Implante de GitHub.

README e histórico do DPO não prescrevem formato para commits humanos ou títulos de PR. O workflow usa a mensagem automática “Publica main@” seguida dos sete primeiros caracteres do commit. Adotar PT-BR claro para trabalho humano. A hospedagem e o vínculo de implantação de profmatheus.com ainda precisam ser comprovados.

### Segurança observada

O gerador em `scripts/htaccess.mjs` produz `dist/.htaccess`. As diretivas abaixo descrevem a saída configurada na referência, sem medição dos cabeçalhos em produção.

| Cabeçalho | Valor observado |
| --- | --- |
| `Strict-Transport-Security` | `max-age=31536000` somente em HTTPS, sem `includeSubDomains` e sem `preload` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

A CSP define `default-src 'none'`, `base-uri 'none'`, `form-action 'none'`, `frame-ancestors 'none'`, `img-src 'self' data:`, `font-src 'self'` e `connect-src 'self'`. A referência usa `media-src https://audio.profmatheus.pro.br`, `script-src 'self' 'wasm-unsafe-eval'` e `style-src 'self'`. Scripts e estilos incorporados recebem hashes SHA-256 gerados no build. Para o acervo, autorizar somente origens de mídia realmente necessárias. Links externos em textos são permitidos. Revisar os parâmetros de rastreamento, preservar consultas legítimas e âncoras e evitar carregamentos externos automáticos.

A referência desativa a listagem de diretórios, protege caminhos iniciados por ponto com exceção de `.well-known`, serve `/404.html`, normaliza HTTPS e host, gera 301 e aplica compressão quando disponível. HTML, XML e TXT exigem revalidação. CSS, JS, MJS e fontes usam 604800 segundos. Imagens e PDFs previstos na regra usam 86400 segundos.

### Robots, sitemap e feeds observados

| Saída | Configuração na referência |
| --- | --- |
| `/robots.txt` | `text/plain; charset=utf-8`. Linhas literais `User-agent: *`, `Allow: /`, linha em branco e `Sitemap: https://dponapratica.com.br/sitemap.xml`, seguidas de quebra final. |
| `/sitemap.xml` | `application/xml; charset=utf-8`. Um `urlset` com `loc` absoluto por destino, sem `lastmod`. Inclui `/`, `/artigos/`, `/buscar/`, `/categorias/`, `/tags/`, páginas, posts publicados e arquivos de categorias e tags usados nos posts. |
| `/rss.xml` | RSS de todos os posts sem marca de rascunho, do mais recente ao mais antigo, com desempate por ID. Idioma `pt-br`, título, resumo, conteúdo HTML completo, data e link. URLs internas absolutas, capa local como imagem e remota como link limpo. |
| `/podcast.xml` | RSS 2.0 de artigos publicados com áudio válido, idioma `pt-BR`, ordem decrescente de data e enclosure `audio/mpeg`. |
| Feeds antigos | `/feed/`, `/feed/rss2/`, `/comments/feed/` e feeds de categoria ou tag de um segmento recebem 301 para `/rss.xml`. |

A conferência usou `src/pages/robots.txt.ts`, `sitemap.xml.ts`, `rss.xml.ts` e `podcast.xml.ts`, os módulos `site`, `posts`, `rss` e `podcast`, o manifesto e o gerador de regras. O gerador de regras define o tipo padrão `application/rss+xml` para XML e exceção `application/xml` para o sitemap. O gerador RSS falha em posts sem HTML compilado. Resolver os dois corpos vazios de posts antes de ativá-lo.

No novo site, derivar as URLs do host aprovado, evitar duplicar a raiz no sitemap e seguir o [mapa de URLs](mapa-urls.md) para feeds legados. Não há evidência suficiente para exigir um podcast neste acervo.

### D2 · Busca local a confirmar

O Pagefind indexa a saída estática durante o build. A página `/buscar/` carrega o índice da própria origem e pesquisa no navegador, com `noWorker` ativado. Os termos ficam no dispositivo. A referência oferece navegação por índices sem JavaScript.

- **A.** Manter Pagefind desde o lançamento. Preservar `connect-src 'self'`, `'wasm-unsafe-eval'` em `script-src`, o MIME `application/wasm` e a revalidação dos arquivos Pagefind sem hash.
- **B.** Desativar a busca. Retirar a etapa de indexação, a rota, links, entrada no sitemap e testes específicos. Remover a exceção de WebAssembly e reavaliar `connect-src` conforme os demais recursos.
- **C.** Adiar a ativação até medir o índice e conferir o conteúdo pesquisável. Aplicar B até a homologação de A.

**Recomendação A.** A busca facilita consultar 779 posts. Antes da liberação, conferir que o índice só contém material público, testar a CSP e verificar no navegador que as consultas não são enviadas ao servidor.

## Referência visual da tese

`src/styles/global.css` e `src/layouts/Base.astro` definem Inter Variable local em WOFF2, latim e latim estendido, com Arial e sans-serif de reserva. Fundo branco, seções claras, névoa e grafite alternam conforme a hierarquia.

| Tokens | Valores observados |
| --- | --- |
| Branco, névoa | `#ffffff`, `#f3f5f7` |
| Grafite, grafite 2 | `#0f1114`, `#1a1d21` |
| Tinta, tinta 2 | `#16181b`, `#50565e` |
| Gelo, gelo 2 | `#f1f4f7`, `#a7aeb6` |
| Ramo, ramo em fundo escuro | `#3d7a47`, `#7fc08a` |
| Semente, semente em fundo escuro | `#b4532a`, `#f0956a` |
| Linha, linha em fundo escuro | `#6b727a`, `#8c939b` |

| Nível | Tamanho em rem | Entrelinha |
| --- | --- | --- |
| Abertura | 2,75 a 6 | 1 |
| Título | 2 a 3,25 | 1,08 |
| Subtítulo | 1,375 a 1,75 | 1,25 |
| Destaque | 1,25 a 1,5 | 1,4 |
| Corpo | 1,125 | 1,65 |
| Texto pequeno | 0,9375 | 1,5 |

A coluna de leitura mede até 38 rem e o contêiner de figuras até 72 rem. Margens laterais de 1, 1,5 e 2 rem, com mudanças em 640 e 1024 px. Espaço vertical de seção entre 4 e 9 rem, intervalo entre parágrafos de 1,25 rem e raio de cartão de 12 px. Links sublinhados, foco visível, atalho para o conteúdo e redução de movimento orientam a acessibilidade.

## Aplicação ao acervo

Adotar os componentes e coleções do DPO com a escala e a coluna de leitura da tese. Exibir em PT-BR a data original junto ao título. Adaptar as rotas mensais para incluir dia local, aceitar páginas hierárquicas e reservar a raiz para a página 177212. O importador precisa converter páginas e registrar sua data de publicação, pois o esquema de páginas do DPO prevê apenas atualização opcional. Sanitizar o HTML antes do processamento de Markdown.

Uma única chave textual `ARCHIVE_NOTICE` controla uma linha pequena e legível exclusivamente no rodapé comum. Texto inicial sugerido “Acervo de textos e publicações — mantido para consulta”. Valor vazio oculta a linha e o espaço correspondente. Não repetir o aviso na página Sobre nem sugerir encerramento definitivo.

## Publicar um novo texto após a implantação

1. Partir da `main` atualizada e abrir a branch da sessão. Confirmar título, data local, slug disponível e direitos de publicação.
2. Criar um Markdown em `src/content/posts/`, preferencialmente `AAAA-MM-DD-slug.md`. Preencher `title`, `description`, `pubDate`, `slug`, `categories` e `tags`. Conferir o fuso e a URL projetada. Manter material privado fora do Git público, inclusive durante a redação.
3. Acrescentar conteúdo, links externos e mídia autorizada com texto alternativo. Para página fixa, usar `src/content/pages/` e informar caminho e data conforme o esquema adaptado.
4. Conferir em `npm run dev`. Executar testes, build limpo e prévia. Validar data, URL, links, índices, RSS, sitemap e busca se ativa.
5. Atualizar o histórico e as pendências. Após as verificações, fazer o commit e enviar a branch para `origin`. Matheus abre o PR no GitHub e faz o merge após a revisão independente. Depois do merge, verificar Actions, `publicacao` e a URL final em HTTPS.
