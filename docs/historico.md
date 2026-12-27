# Histórico do profmatheus.com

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
