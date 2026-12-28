# Histórico do profmatheus.com

## 2026-12-28 · Sessão 6 · URLs, redirecionamentos e feeds

A branch `feat/sessao-6-urls-redirecionamentos-feeds` partiu de `origin/main` em `00b9ab4fc8c5d408ab85530f642d9a2ced83a052` (merge da Sessão 5). Não foram adicionadas dependências npm (`package.json` e `package-lock.json` intocados) nem editados os `796` arquivos Markdown em `src/content/`.

**Feeds, sitemap e `robots.txt` nativos (`S6-1A`, `S6-5A`).** Criados os helpers `src/lib/rss.mjs` e `src/lib/sitemap.mjs` e os endpoints estáticos `src/pages/rss.xml.ts`, `src/pages/sitemap.xml.ts` e `src/pages/robots.txt.ts`, com constantes em `src/lib/site.mjs` e descoberta `<link rel="alternate" type="application/rss+xml" href="/rss.xml">` em `src/layouts/BaseLayout.astro`. O `/rss.xml` gera RSS 2.0 determinístico (`lastBuildDate` derivado da data do post mais recente, `2020-03-18`), com os `30` posts mais recentes, resumo em texto limpo extraído via `@mixmark-io/domino` com remoção de caracteres de controle inválidos em XML 1.0 e escape XML estrito. O `/sitemap.xml` lista sem `<lastmod>` exatamente as `1.351` rotas HTML indexáveis (`4` índices + `23` páginas + `773` posts + `12` anos + `46` categorias + `493` tags com `>= 3` posts), em paridade 1:1 com as páginas sem `noindex`.

**Redirecionamentos e cabeçalhos no `.htaccess` (`S6-2A`, `S6-3A`, `S6-4A`).** `scripts/htaccess.mjs` passou a derivar dinamicamente de `dist/` os anos publicados (`2009`–`2020`) e a faixa de paginação do blog (`2`–`31`), gerando `77` diretivas `RewriteRule` (`74` `301`, `2` `410 Gone`, `1` `404` para dotfiles) e `7` `RewriteCond`, além de `AddType application/rss+xml .xml`, `AddCharset utf-8 .xml` e `<Files "sitemap.xml"> ForceType application/xml </Files>`. As regras cobrem em salto único para `https://profmatheus.com/...`: `410 Gone` em feeds de comentários (`/comments/feed/` e `/AAAA/MM/DD/<slug>/feed/`, com sufixos opcionais `rss2`/`atom`/`rdf`), `301` para `/rss.xml` em feeds gerais, dos `57` aliases D3 e de categorias/tags existentes (em regras separadas com `RewriteCond %{DOCUMENT_ROOT}/.../index.html -f`), busca legada `/?s=...` → `/buscar/` (`QSD`), `_wp_old_slug` (`177425`), `_wp_old_date` (`178866`), `3` atalhos internos com destino publicado (`/livros/`, `/cursos/`, `/inscreva-se/`), `57` aliases D3 (inclusive `/page/N/`), paginação do blog e de taxonomias, datas mensais/diárias/anuais paginadas restritas aos anos existentes e `/author/*` genérico (sem expor logins administrativos). Um quarto atalho avaliado inicialmente foi mantido em `404` natural porque seu destino histórico corresponde a página excluída em D5/D6, preservando a regra de zero `301`→`404` e a higiene de repositório público.

**Verificação local.** Passaram os `66` testes Node (`npm test`, incluindo `scripts/rss.test.mjs`, `scripts/sitemap.test.mjs` e o simulador de `RewriteCond`+`RewriteRule` em `scripts/htaccess.test.mjs`), `npx astro check` (`61` arquivos, `0` erros, `0` avisos), build completo (`npm run build`: `2.370` HTMLs, `1.351` URLs no `sitemap.xml`, `30` itens no `rss.xml`, `robots.txt`, `.htaccess` sem captura de rotas reais e `legacyDigest` preservado, `796` docs Pagefind) e Playwright (`npm run test:browser`: `21` páginas em 2 temas, `0` violações de CSP, `0` workers e `0` requisições externas). `npm audit --audit-level=high` manteve `0` críticos e exatamente os mesmos `9` GHSAs residuais da exceção `S1.5-A`.

## 2026-12-28 · Sessão 5 · Taxonomias, menus e navegação

A branch `feat/sessao-5-taxonomias-navegacao` partiu de `origin/main` em `35191508b967e4a5c9455e1993c251c92dbc6cca` (merge da Sessão 4). Não foram adicionadas dependências npm (`package.json` e `package-lock.json` intocados) nem JavaScript adicional fora do já permitido pela CSP.

**Consolidação de tags (D3) e catálogo de rótulos.** Criado `src/data/taxonomias.json` com `46` categorias (rótulos limpos em *sentence case*, incluindo `direito-constitucional-2` → *Direito constitucional*, `direito-eleitoral-2` → *Direito eleitoral*, `technolawpt` → *TechnoLawPT* e `uncategorized` → *Sem categoria*), `1.481` tags canônicas e `57` aliases em `54` destinos canônicos (com `gdpr` / `GDPR` como canônico de `rgpd` e `regulamento-geral-de-protecao-de-dados`). O script idempotente `scripts/normalizar-tags.mjs` normalizou cirurgicamente o bloco `tags:` em `358` dos `773` posts (`604` substituições de alias, `553` deduplicações; `7.353` → `6.800` ocorrências), confirmado com `0` alterações na segunda execução e em `--check`. O mapa `tagAliases` fica disponível para os redirecionamentos `301` da Sessão 6.

**Rotas, paginação, SEO e navegação.** Substituído `src/pages/blog.astro` por `/blog/` paginado (`25` posts/página) e `/blog/page/2/`…`/31/` (sem página 1 duplicada), arquivos anuais `/2009/`…`/2020/` com barra de atalho (`BarraAnos.astro`), índices `/categorias/` e `/tags/` (este com destaques e âncoras alfabéticas `0–9`, `A–Z` sem JS) e páginas legadas `/category/<slug>/` (`46`) e `/tag/<slug>/` (`1.481`). Aplicado `noindex, follow` (mantendo `<link rel="canonical">` próprio) em `/blog/page/*` e tags com `< 3` posts; `data-pagefind-body` permanece exclusivo em `PostLayout.astro` e `PageLayout.astro` (`796` documentos no Pagefind). Cabeçalho atualizado com marca clicável (`/`), 6 links desktop e menu mobile sem JS (`<details class="menu">`); rodapé em 2 colunas com 9 links institucionais/secundários + `ARCHIVE_NOTICE` condicional; posts com breadcrumb (`Início › Blog › AAAA`), categorias, tags canônicas e cartões cronológicos `Anterior` (`rel="prev"`, mais antigo) / `Próximo` (`rel="next"`, mais recente); páginas com breadcrumb hierárquico e navegação contextual na seção `/sobre-o-autor/`.

**Verificação local.** Passaram os `60` testes Node (`npm test`, incluindo a nova suíte `scripts/taxonomias.test.mjs`), `astro check` (`54` arquivos, `0` erros, `0` avisos), build completo (`npm run build`: `2.370` HTMLs gerados em `10,50 s`, `796` documentos Pagefind em pt-br, `0` aliases residuais, `0` links quebrados, `0` atributos `style`, CSP e HSTS intactos) e Playwright (`npm run test:browser`: `21` páginas em 2 temas e larguras `320`–`1440` px, menu mobile `<details>` funcional com e sem JS sem rolagem horizontal, taxonomias, paginação, arquivo anual, breadcrumb, `prev`/`next`, busca Pagefind, `0` violações de CSP, `0` workers e `0` requisições externas). `npm audit --audit-level=high` manteve `0` críticos e exatamente os mesmos `9` GHSAs da exceção `S1.5-A`.

## 2026-12-28 · Sessão 4 · Recuperação e tratamento de mídias

A branch `feat/sessao-4-midias` partiu de `origin/main` em `87aa10e1f9c7d2a517d64ae7f46bd98a2a0b0bf4`. Os binários autorizados foram lidos exclusivamente da revisão `09a5735b1fa1bd4e592e4f08c70fb298bb58c926` da branch privada `midias-sessao4` (`wp-export-tmp`), em diretório temporário fora do projeto e removido antes do commit. Nenhum arquivo privado (`manifest.json`, `RELATORIO.md` ou XML) entrou no repositório público.

**Mídias e documentos (D4, S4-5, S4-6, S4-8 e S4-9).** O script reprodutível `scripts/preparar-midias.mjs` (via `sharp@0.35.6`, sem alterar `package.json` nem `package-lock.json`) processou 176 imagens únicas (61 da própria origem usando os 46 originais sem `-LxA` + 115 de `pensarpoliticamente.files.wordpress.com`), reduzindo o peso de 77,38 MB para 16,30 MB em `public/midia/`, com maior lado ≤ 1600 px, orientação EXIF aplicada e 0 metadados EXIF/IPTC/XMP. No GIF animado de `179901` (`mjbcJBhonsRS4sjyhckjjry7qr62-zsj432i2.gif`, 497,9 KB), o WebP animado (`quality: 60`, `effort: 6`) resultou em 761,6 KB; aplicou-se o fallback S4-8 mantendo-o como `.gif` animado reprocessado sem metadados (595,2 KB). Os 25 documentos próprios (54,17 MB; 23 PDFs, 1 DOCX e 1 PPTX, incluindo `2012-1_aula_nazismo-cc3b3pia.pptx`) foram copiados para `public/wp-content/uploads/` preservando os caminhos originais. Em 89 arquivos Markdown foram reescritas 185 imagens, 122 links `<a href>` envolventes de imagens recuperadas e 40 links de documentos; os 28 links com destino editorial distinto e as 8 imagens não recuperadas (3 de `mpassosbr.files.wordpress.com` em 404 + 5 externas) permaneceram preservados/neutralizados.

**Seleção editorial e renderização (S4-7/1).** O post `2710` (`2011-11-18-e-realmente-um-joao-bobo.md`) foi excluído e incluído em `scripts/piloto.mjs`, sem importação de sua imagem, levando o acervo de 797 para 796 publicações (773 posts e 23 páginas). Os casos `178063`, `4247` e `163621` foram preservados, mantendo o bloqueio contra associação automática de `attachment_...` por ID. Em `src/lib/markdown.mjs`, a liberação de `<img>` passou a exigir caminho local sob `/midia/` com `loading="lazy"` e `decoding="async"`, mantendo `/wp-content/uploads/` e domínios externos neutralizados. `scripts/htaccess.mjs` acrescentou MIME/cache para `.docx`, `.pptx` e `.gif` sem alterar a CSP.

**Verificação local.** Passaram os 55 testes Node (`npm test`), dois builds limpos (`npm run build`: `astro check` sem erros, 799 HTMLs, 176 mídias com 0 EXIF/IPTC/XMP e ≤ 1600 px, 25 documentos, 100% dos `<img src>` e links `/midia/` e `/wp-content/uploads/` resolvidos em `dist/`, `legacyDigest` atualizado e 796 documentos Pagefind em pt-br) e o Playwright (`npm run test:browser`: `naturalWidth > 0` em todas as imagens de `178063`, `4247` e `163621`, neutralização confirmada em `1707` e `177581`, 0 violações de CSP, 0 workers e 0 requisições externas). `npm audit --audit-level=high` manteve os mesmos 9 GHSAs da exceção S1.5-A, com zero críticos. A CI do PR, a revisão independente e a homologação seguem pendentes.

## 2026-12-28 · Sessão 3B · Importação integral do acervo

A branch `feat/sessao-3b-importacao-completa` partiu de `d6ff49decd62c11a42f5f688a7dae820a4b36ef3`. A importação selecionou 797 dos 810 itens elegíveis, com 774 posts e 23 páginas. A carga acrescentou 783 arquivos e reproduziu integralmente os 14 do piloto. As decisões editoriais e a revisão de privacidade foram aplicadas antes de gravar o conteúdo.

A raiz exibe “Bem-Vindo!”. A listagem estática em `/blog/` reúne os posts por data local. A página 404 dá acesso ao início, ao blog e à busca. A recuperação seletiva de mídias segue na Sessão 4. Taxonomias e navegação completa seguem na Sessão 5.

A simulação, a escrita e duas conferências sucessivas validaram a carga. Os testes Node e o build local verificaram as rotas, a privacidade e a CSP dos 800 HTMLs, além dos 797 documentos do Pagefind em português brasileiro. O Playwright exercitou uma amostra determinística em dois temas e confirmou uma resposta HTTP 404. A auditoria reproduziu os nove avisos já documentados, com zero críticos. A CI do PR, a revisão independente e a homologação permanecem pendentes.

## 2026-12-27 · Sessão 3A · Importador WordPress e piloto

A branch `feat/sessao-3a-importador-piloto` partiu de `0667494533f838d1ce5f47d8eccfff478c87797d`. A divisão da Sessão 3 reservou a carga integral para a 3B. O WXR 1.2 da revisão registrada no inventário foi lido fora do projeto e a referência temporária foi removida.

**Importação.** O comando `npm run importar:wordpress -- --help` documenta as opções. Informe o arquivo externo por `--xml` ou pela variável de ambiente indicada na ajuda. Sem IDs, a simulação só conta os elegíveis. Para o piloto, use `--ids 8,177261,183315,1651,1661,2212,2644,2942,163698,3407,3424,177581,177639,180665` com um modo por execução. A sequência `--dry-run`, `--write` e duas execuções de `--check` confirmou 810 elegíveis, 11 posts e três páginas selecionados e arquivos idênticos. O importador recusa arquivos divergentes e valida a seleção contra o inventário. A CI usa o Markdown versionado e testes com dados sintéticos.

**Conteúdo.** O importador preserva títulos, dias locais, caminhos, taxonomias, links e referências de imagens. Reconstrói HTML permitido, trata parágrafos clássicos, blocos Gutenberg e shortcodes e substitui incorporações ativas por referências estáticas. O campo `wordpressId` é obrigatório na geração e opcional no esquema comum. O Sätteri neutraliza também imagens dos uploads legados da própria origem. O verificador limita as exceções de links históricos a destinos e publicações específicos. A raiz provisória, as rotas, os layouts e o CSS permanecem iguais.

**Dependências.** Node 24.22.3 e npm 11.19.1. As dependências de desenvolvimento fast-xml-parser 5.12.2 e turndown 7.2.5 foram fixadas. Antes e depois da instalação e após novo `npm ci`, os relatórios de vulnerabilidades foram idênticos. A auditoria retornou código 1 com os nove GHSAs de S1.5-A, dois altos e sete moderados, sem críticos. As cadeias de SVGO 4.1.0 foram conferidas com `npm explain`. O otimizador continua desativado.

**Validação local.** Passaram 49 testes, incluindo 13 do importador. O Astro verificou 38 arquivos com zero erros, zero avisos e duas sugestões sobre a API obsoleta `XMLValidator`. A validação estrutural foi mantida com o pacote aprovado. O build limpo e a segunda conferência validaram 17 HTMLs e 15 documentos em pt-br no Pagefind 1.6.0. O Chromium local 156.0.8078.79 com Playwright 1.56.1 exercitou as 17 rotas nos dois temas e em cinco larguras, impressão, teclado, persistência e busca com zero, um e três resultados. A CSP veio do artefato. Não houve violações, workers, requisições externas automáticas ou transmissão dos termos pesquisados.

A revisão independente e a CI do PR continuam pendentes. D5, D6, S3-C e a paridade integral ficam para a 3B. Mídias aguardam a Sessão 4. Produção segue bloqueada.

## 2026-12-27 · Sessão 2 · Identidade visual e layouts

A branch `feat/sessao-2-identidade-visual` partiu de `origin/main` em `de0d037f3115c96c8ad5ffdb09150939172d0fec`. A referência visual foi `tese_doutorado` em `7af4cdfbd02fcc1142ef471d14ef60bfd1a216ee`. As cinco decisões da Sessão 2 receberam a opção A.

**Tema e fonte (S2-A e S2-C).** Os 14 tokens da tese foram organizados em pares para os temas claro e escuro. O CSS acompanha o sistema e o botão guarda a escolha manual. O script no início do documento recebe hash SHA-256 do gerador existente. A Inter Variable 5.3.0 fornece os dois WOFF2 locais. O preload latino e o CSS usam a mesma URL. Os testes de contraste cobrem 20 combinações de texto, ações, destaques e bordas nos dois temas.

**Estrutura e navegação (S2-B, S2-D e S2-E).** O layout comum reúne navegação configurável, atalho para o conteúdo e rodapé. Os layouts de posts e páginas exibem as datas originais. A raiz apresenta o acervo, a busca usa a API local do Pagefind e a 404 oferece caminhos de retorno. O menu contém Início e Buscar. O aviso do rodapé permanece vazio.

O carregador glob emitia avisos ao encontrar somente `.gitkeep`. Na checagem e no build, o carregador agora limpa os registros dessa coleção reservada e as rotas retornam caminhos vazios. O glob continua ativo para conteúdo real e para observar os arquivos em desenvolvimento. Os schemas e o visitante HAST do Sätteri foram preservados.

**Testes isolados.** O Astro Container renderizou os layouts, os cartões e a lista com dados em memória. A substituição de `site.mjs` em um servidor Vite exclusivo do teste comprovou o escape e a exibição única do aviso preenchido no rodapé. O valor original omitiu a linha. O teste dispensa o middleware HTTP de desenvolvimento e o WebSocket e fecha o Vite ao terminar.

**Verificação local.** Node 24.22.3 e npm 11.19.1. Passaram `npm ci`, a instalação com pares estritos e `npm ls --all`. A checagem final dos 35 arquivos terminou sem erros, avisos ou sugestões. Passaram 35 testes Node, incluindo os 21 anteriores. Após a limpeza de `dist/`, o build e a segunda execução de `npm run check:build` confirmaram apenas `index.html`, `buscar/index.html` e `404.html`, os dois WOFF2, os links, canonical, CSP e HSTS. Somente a raiz entrou no índice pt-br do Pagefind 1.6.0.

O Playwright 1.56.1 usou o Chromium local 156.0.8078.79 com a CSP do artefato. O teste confirmou a escolha de tema no primeiro quadro com CSS, a persistência entre páginas, o comportamento sem armazenamento ou JavaScript, o teclado, a impressão e as fontes sem download duplicado. A consulta por “publicações” retornou a raiz e a consulta negativa retornou zero resultados nos dois temas. Não houve violações de CSP, workers, requisições externas ou transmissão de termos. A verificação sem JavaScript leu diretamente o elemento `noscript`.

A inspeção das 30 capturas cobriu as três páginas em ambos os temas a 320, 390, 768, 1024 e 1440 px. O botão de busca ficou abaixo do campo a 320 px e ao lado nas demais larguras. Não houve rolagem horizontal da página. As capturas temporárias foram removidas.

**Segurança e limites.** Os relatórios de `npm audit --json` antes e depois da Inter e após a instalação limpa mantiveram os mesmos nove avisos individuais na árvore de SVGO 4.1.0, dois altos e sete moderados, sem críticos. O npm contabilizou cinco pacotes afetados e retornou código 1 com `--audit-level=high`. A exceção S1.5-A continua restrita aos avisos documentados. O otimizador SVG permanece desativado. A CI do PR, a revisão independente e a homologação do servidor seguem pendentes. A publicação continua bloqueada. A Sessão 3 depende de D5 e D6 antes do piloto privado.

## 2026-12-27 · Sessão 1.5 · Migração para Astro 7

A branch `chore/sessao-1-5-astro-7` partiu de `origin/main` em `cdb648e9b1ba9b2a8a16d4eae47c23d2aa4aa148`. As decisões S1.5-A, S1.5-B, S1.5-C e S1.5-D receberam a opção A.

**S1.5-A = A.** A atualização eliminou o crítico GHSA-26w7-cxv4-gfx2 de AVIF. O lockfile resolveu Sharp 0.35.6. A auditoria passou de 27 para nove avisos individuais, sem críticos. Os dois altos e sete moderados pertencem à árvore do SVGO 4.1.0, verificada com `npm explain`. O npm classifica cinco pacotes afetados e retorna código 1 com `--audit-level=high`. A [exceção documentada](pendencias.md#segurança-e-operação) exige manter `experimental.svgOptimizer` desativado e reavaliar mudanças de exposição.

**S1.5-B = A e S1.5-C = A.** O manifesto mudou apenas Astro para 7.5.3, Vite para 8.4.6 e o piso do Node para 22.23.4. Os workflows mantêm a série 22. As coleções usam Zod 4.6.7 via `astro/zod`. O npm resolveu a árvore sem substituições de versões. A instalação e a reinstalação com verificação estrita de pares passaram, assim como `npm ls --all`.

**S1.5-D = A.** A integração local usa `astro:config:setup` e a lista pública `processor.options.hastPlugins` do Sätteri. A opção `features.rawHtml` permite visitar imagens em HTML embutido, que por padrão permanecem em nós opacos. A compilação de uma página temporária confirmou imagens locais, links para as remotas e o destino original em imagens já vinculadas. A importação ainda exige sanitização.

**Verificação local.** Node 24.22.3 e npm 11.19.1. A checagem terminou sem erros, avisos ou sugestões. Os avisos de coleções vazias durante a sincronização são esperados. Na primeira rodada, três testes novos esperavam `null` para elementos ausentes no Domino. Após verificar a ausência pela contagem de elementos, passaram os 21 testes, incluindo os contratos dos 810 destinos e os quatro testes de workflows.

O build limpo e as conferências de `dist/` validaram três páginas, links, canonical, CSP, HSTS e um documento em pt-br no Pagefind 1.6.0. O Playwright 1.56.1 usou o Chromium local 156.0.8078.79 via `CHROMIUM_PATH`. A busca carregou JS e WebAssembly, retornou um e zero resultados e permitiu navegação pelo teclado sem violações de CSP, requisições externas ou transmissão dos termos.

**Limites.** A CI com o Chromium gerenciado pelo Playwright e a homologação no servidor seguem pendentes. A publicação continua bloqueada e o workflow manual permanece restrito à `main`. A identidade visual fica para a Sessão 2.

## 2026-12-27 · Sessão 1 · Base Astro, segurança e CI

A branch `feat/sessao-1-base-astro-ci` partiu de `origin/main` em `c1641d6b39ba35a461bb02f0025ba6b62e7857a7`. A referência estrutural foi conferida na revisão registrada na Sessão 0. O Git da cópia temporária foi retirado após a comparação do hash e o diretório de referências foi removido ao final.

**Decisões.** Matheus aprovou D1-A (HTTPS sem www), D2-A (Pagefind local), S1-A (README em PT-BR), S1-B (CI ativa e publicação manual pela main) e S1-C (Playwright com Chromium). D3 a D6 seguem abertas nas [pendências](pendencias.md).

**Escopo.** A base inclui `package.json`, lockfile, configurações de Astro e TypeScript, coleções vazias e páginas técnicas em `src/`, testes e verificadores em `scripts/`, CI e publicação em `.github/workflows/`, README e registros da sessão. As datas usam o calendário local e as descrições podem estar ausentes ou vazias. A chave `ARCHIVE_NOTICE` permanece vazia e sem renderização. Não houve importação, definição da identidade visual nem publicação.

**Verificação local.** Node 24.22.3 e npm 11.19.1. A instalação com `npm ci` passou. O lockfile exige pelo menos Node 22.19.0 na série 22. A checagem de tipos passou sem diagnósticos. O carregador avisou que não há Markdown nas duas coleções. Passaram os 15 testes, incluindo os contratos dos 810 destinos do mapa e quatro testes dos workflows. O build limpo e a segunda conferência de `dist/` validaram três páginas, links, canonical, CSP, HSTS e apenas um documento técnico no índice pt-br. A verificação dos caminhos não representa uma medição HTTP das 810 URLs.

O Chromium local 156.0.8078.79 carregou JavaScript e WebAssembly sob a CSP gerada. A busca por teclado retornou um resultado e depois nenhum, com navegação até a raiz e sem violações de CSP, requisições externas ou transmissão dos termos. A prévia respondeu 200 em `/`, `/buscar/` e `/pagefind/pagefind-entry.json` e foi encerrada.

**S1-D · Diagnóstico concluído.** `npm audit --audit-level=high` retornou código 1. Os 27 avisos da árvore de `astro@5.18.2` afetam nove pacotes, um crítico, cinco altos, dois moderados e um baixo. O crítico [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) envolve a otimização de imagens AVIF não confiáveis via Sharp. Não foi identificada correção na série 5.x nem exposição pública direta no artefato estático técnico atual.

**S1-E = B · Exceção temporária aprovada.** Matheus autorizou manter as versões fixas da Sessão 1. Enquanto o projeto usar Astro 5.18.2, fica vedada a publicação em produção. O workflow permanece exclusivamente manual, sem disparo. Não processar imagens não confiáveis com `sharp@0.34.5`, manter `experimental.svgo` desativado e sanitizar o HTML externo antes de incorporá-lo.

**Próxima etapa.** Antes da Sessão 2, a Sessão 1.5 avaliará em branch e PR próprios a migração para Astro 7.5.3 com Node ≥ 22.23.4, Vite 8 e Zod 4. A nova auditoria deverá verificar eventuais avisos transitivos de `svgo@^4.1.0`. A escolha automática do Chromium sem `CHROMIUM_PATH` foi conferida em código e aguarda validação no GitHub Actions no PR da Sessão 1. DNS, certificados e comportamento da hospedagem permanecem pendentes de homologação.

## 2026-12-27 · Sessão 0 · Descoberta e governança

**Base de trabalho** — branch `work` no mesmo commit de `origin/main`, `372693fa7d8e67b92b591f78655ee67ee8958063`. O único arquivo original era o README. Matheus aprovou a execução documental após a apresentação do plano.

| Referência temporária | HEAD conferido antes da remoção do Git local | Uso |
| --- | --- | --- |
| `tese_doutorado` | `7af4cdfbd02fcc1142ef471d14ef60bfd1a216ee` | Escala visual e leitura |
| `dpo-na-pratica-site` | `83b12c3e483d7795c2b814b6f31abad22f9bca90` | Arquitetura, segurança e publicação |
| `wp-export-tmp` | `57e4fbcb3e02e07a7c659423d56170310de51bb7` | Exportação WXR 1.2 |

O parse completo contabilizou 1.448 itens, 779 posts e 31 páginas publicados, 583 anexos e 657 comentários. O [inventário](inventario-wordpress.md) e o [mapa](mapa-urls.md) organizam 810 URLs editoriais. A página 177212 ocupa a raiz, com corpo e template padrão. A listagem de artigos tem rota própria proposta.

**Decisões fechadas** — acervo estático em PT-BR com possibilidade de novas publicações, datas originais visíveis, preservação de conteúdo autorizado, URLs e links externos, arquitetura do DPO e identidade visual da tese. Excluir comentários e serviços dinâmicos do WordPress. Aviso configurável apenas no rodapé. Separar execução e revisão na nuvem, com aprovação prévia e merge por Matheus.

**Regra editorial definida por Matheus** — preservar integralmente os títulos das páginas e dos posts publicados. Ignorar rascunhos e itens privados na seleção editorial e incluí-los apenas nas contagens agregadas.

**Riscos observados** — arquivos binários ausentes do WXR, identificadores inconsistentes, possíveis dados protegidos em textos públicos, registros incompletos, rotas diárias e hierárquicas, diferenças de data em UTC, grafias e tags repetidas. O importador de referência só relata as páginas. O RSS da referência exige corpo compilado.

**Entrega** — regras de exclusão e sete documentos de governança, descoberta e planejamento. README preservado. Sem código do site, importação definitiva, publicação ou alteração das referências. Revisão da branch, definições D1 a D6 e sessões futuras estão em [pendências](pendencias.md) e no [plano](plano-migracao.md).
