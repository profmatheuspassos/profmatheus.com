# Pendências

## Decisões fechadas até a Sessão 9 (migração concluída)

As escolhas abaixo substituem as alternativas ainda apresentadas como abertas nos documentos de descoberta. A data e as evidências constam no [histórico](historico.md).

| ID | Escolha | Aplicação |
| --- | --- | --- |
| D1 | A | `https://profmatheus.com` como origem. HTTP e www recebem 301 direto com caminho e consulta preservados. |
| D2 | A | Pagefind local, sem worker, com WebAssembly na CSP. |
| S1-A | A | README em PT-BR com os comandos do projeto. |
| S1-B | A | CI em PR e push na `main`. Publicação manual apenas pela `main` até a virada aprovada na Sessão 8. |
| S1-C | A | Playwright e Chromium validam a busca com a CSP do build. |
| S1-D | Concluída | Diagnóstico dos avisos do npm, das dependências afetadas e da exposição no site e no build. |
| S1-E | B | Exceção do Astro 5 encerrada na Sessão 1.5. |
| S1.5-A | A | Aceitar apenas os nove avisos do otimizador SVG desativado, conforme a seção de segurança. |
| S1.5-B | A | Atualizar Astro e Vite sem acrescentar dependências ou mudar os demais pacotes diretos. |
| S1.5-C | A | Usar Node ≥ 22.23.4 e manter a série 22 nos workflows. |
| S1.5-D | A | Usar Sätteri e testar imagens em Markdown e HTML bruto. |
| S2-A | A | Tema do sistema, escolha manual persistida e inicialização antecipada com hash da CSP. |
| S2-B | A | Layouts, cartões e rotas preparados. Somente a raiz, a busca e a 404 geram HTML. |
| S2-C | A | Inter Variable 5.3.0 local em WOFF2, latino e latino estendido. |
| S2-D | A | Menu configurável com Início e Buscar, mais controle de tema. |
| S2-E | A | Aviso exclusivo do rodapé controlado por `ARCHIVE_NOTICE`, vazio nesta entrega. |
| S3-A | B | Separar o motor e o piloto da importação integral da Sessão 3B. |
| S3-B | A | Versionar o importador e seus testes sintéticos. Manter a fonte fora do projeto. |
| S3-D | A | Preservar referências originais de imagem no Markdown. |
| S3A-1 | A | Fixar fast-xml-parser 5.12.2 e turndown 7.2.5 em desenvolvimento, sem novos alertas. |
| S3A-2 | A | Neutralizar também uploads legados da própria origem no visitante HAST até a Sessão 4. |
| S3-C | A | Página inicial importada em `/` e listagem de posts em `/blog/`. |
| D5/D6 | Concluídas | Seleção e revisão editorial aplicadas às 797 publicações do acervo (796 após S4-7/1). |
| D4 | C | Backup privado em `wp-export-tmp` (`midias-sessao4`) e recuperação seletiva das mídias autorizadas. |
| S4-5 | A | Otimizar 176 imagens (61 próprias usando os 46 originais sem `-LxA` + 115 de `pensarpoliticamente`) para WebP ≤ 1600 px sem EXIF/IPTC/XMP via `sharp@0.35.6`. |
| S4-6 | A | Publicar os 25 documentos próprios em `public/wp-content/uploads/...`, preservando os caminhos originais. |
| S4-7/1 | A | Excluir o post `2710` (charge de terceiro sem texto autoral) e sua imagem; acervo passa a 796 publicações (773 posts + 23 páginas). |
| S4-8 | A | Fallback para `.gif` reprocessado sem metadados no GIF animado de `179901` (`mjbcJBhonsRS4sjyhckjjry7qr62-zsj432i2.gif`), cujo WebP animado (q=60, effort=6) superou o original. |
| S4-9 | A | Reescrever os 122 links `<a href>` envolventes de imagens recuperadas para `/midia/...`, preservando intactos os 28 links com destino editorial distinto. |
| D3 | C | Escopo intermediário: consolidados 57 aliases em 54 tags canônicas (`1.537` → `1.481` tags), com `gdpr` (`GDPR`) como canônico de `rgpd` e `regulamento-geral-de-protecao-de-dados`. Mapa legível por máquina em `src/data/taxonomias.json` (`tagAliases`) para gerar 301 na Sessão 6. |
| S6-1 | A | Feed `/rss.xml` nativo em Astro (sem `@astrojs/rss`), determinístico com os `30` posts mais recentes, resumo em texto limpo e descoberta via `<link rel="alternate" type="application/rss+xml">`. |
| S6-2 | A | `301` para `/rss.xml` em feeds gerais e de taxonomias existentes/aliases D3 (com sufixo opcional `rss2`/`atom`/`rdf`); `410 Gone` em feeds de comentários (`/comments/feed/` e posts `/AAAA/MM/DD/<slug>/feed/`). |
| S6-3 | A | Regras `301` em salto único no `.htaccess` (sem `?p=`/`?page_id=`): `57` aliases D3 (inclusive `/page/N/`), `_wp_old_slug` (`177425`), `_wp_old_date` (`178866`), paginação `/page/N/` e taxonomias/datas derivadas dinamicamente de `dist/`, `/author/*` genérico (sem logins) e `/?s=...` → `/buscar/` (`QSD`). |
| S6-4 | A | `301` para os `3` atalhos internos com destino publicado (`/livros/`, `/cursos/`, `/inscreva-se/`). Loja descontinuada, relatórios Jetpack, `/eventos/`, `/ebooks-gratuitos/`, `/listapd/` e itens excluídos em D5/D6 (incluindo atalho cujo destino foi excluído em D5/D6) permanecem em `404` natural. |
| S6-5 | A | `sitemap.xml` (sem `<lastmod>`, exatamente `1.351` URLs indexáveis) e `robots.txt` via endpoints estáticos nativos em Astro, sem dependências novas. |
| S7-1 | A | Sanitização direcionada nos documentos de `public/wp-content/uploads/` (`2012-1_aula_nazismo-cc3b3pia.pptx` + 6 PDFs próprios alvo), preservando caminhos, nomes e autoria bibliográfica acadêmica, com verificação binária em bytes brutos e streams descomprimidos. |
| S7-2 | A | `ARCHIVE_NOTICE` preenchido em `src/lib/site.mjs` com `"Acervo de textos e publicações — mantido para consulta"`. |
| S7-3 | A | Nova página nativa `/aviso-de-privacidade-geral/` (`Aviso de Privacidade`, identificando a Hostinger e o canal `contato@dponapratica.com.br`), remoção de `/termos-de-uso-dos-comentarios/` (`177467` em `excluded`) com `301` para `/termos-de-uso-do-site/`, `301` de `/politica-de-privacidade/` → `/aviso-de-privacidade-geral/`, rodapé atualizado para `Privacidade` e revisão das páginas institucionais. |
| S7-4 | B | Pinagem por SHA completo de todas as GitHub Actions (`ci.yml` e `publicar.yml`), `AddType application/pdf .pdf`, `COOP`/`CORP` (`same-origin`), `alt` preenchido nas 4 imagens informativas e reforço de `scripts/conferir-build.mjs` (0 `.map`/`sourceMappingURL`, `alt` obrigatório e allowlist estrita de e-mails mantendo a saída padrão do Pagefind). |
| S7-5 | A | Validador HTTP somente leitura `scripts/conferir-servidor.mjs` (`npm run check:server`) com suíte unitária e roteiro *go/no-go* de pré-produção e reversão em `docs/homologacao.md`. |
| S8-1 | B | Ativar disparo automático de `.github/workflows/publicar.yml` em `push` na `main` com `paths-ignore: ['docs/**', 'README.md']`, mantendo `workflow_dispatch`, após virada validada na Hostinger. |
| S9-1 | B | Manter o repositório privado temporário `wp-export-tmp` por 7 dias após a publicação (`2027-01-04`) antes da exclusão manual. |
| S9-2 | A | Manter o banco de dados legado do WordPress inativo na Hostinger por 7 dias (`2027-01-04`) antes da exclusão manual, preservando o backup manual completo gerado em `2026-12-28 15:18`. |
| S9-3 / S9-5 / S9-6 | A | Encerrar definitivamente o projeto na Sessão 9 (sem abrir Sessão 10), mantendo scripts e documentos de migração como registro histórico sem alterar código, scripts, testes ou workflows, e documentando no `README.md` a nota técnica sobre as travas de paridade de `scripts/conferir-build.mjs` e `src/data/taxonomias.json` para a eventual primeira publicação futura. |

## Decisões em aberto e ações manuais pós-migração

**Migração concluída em `2026-12-28`.** Nenhuma decisão técnica, editorial ou de publicação permanece em aberto. Restam exclusivamente duas ações manuais de limpeza pós-migração agendadas para **`2027-01-04`** (7 dias após a virada):

| Data prevista | Responsável | Ação manual pós-migração | Referência |
| --- | --- | --- | --- |
| `2027-01-04` | Matheus | Excluir manualmente o repositório privado temporário `wp-export-tmp` após o período de retenção de 7 dias. | `S9-1B` |
| `2027-01-04` | Matheus | Remover manualmente o banco de dados legado do WordPress (inativo na Hostinger), mantendo preservado o backup manual completo de `2026-12-28 15:18`. | `S9-2A` |

## Segurança e operação

### Exceção encerrada do Astro 5

Na Sessão 1, S1-D identificou 27 avisos em nove pacotes. S1-E permitiu temporariamente `astro@5.18.2` com `sharp@0.34.5`. O upgrade para `astro@7.5.3` com `sharp@0.35.6` eliminou o crítico [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) de AVIF e encerrou essa exceção. O [histórico](historico.md) preserva as medidas da época.

### Exceção vigente de S1.5-A

O comando `npm audit --audit-level=high` retorna **código 1**. Há zero críticos e nove avisos individuais, dois altos e sete moderados. Por propagação, o npm contabiliza cinco pacotes afetados, dois altos (`domutils` e `css-select`) e três moderados (`css-what`, `svgo` e `astro`).

A exceção cobre exclusivamente os avisos abaixo nas cadeias confirmadas por `npm explain`.

- **C1** — `astro@7.5.3 → svgo@4.1.0 → css-select@6.0.0 → domutils@3.2.2`.
- **C2** — `astro@7.5.3 → svgo@4.1.0 → css-what@7.0.0`.
- **C3** — `astro@7.5.3 → svgo@4.1.0 → css-select@6.0.0 → css-what@7.0.0`.

| Aviso | Severidade | Cadeia | Impacto |
| --- | --- | --- | --- |
| [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | Alta | C1 | CPU excessiva em `removeSubsets()` |
| [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) | Alta | C1 | Multiplicação de objetos de mídia em `getFeed()` |
| [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w) | Moderada | C1 | Custo quadrático em buscas |
| [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) | Moderada | C1 | Estouro de pilha ao extrair texto |
| [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) | Moderada | C1 | Estouro de pilha em consultas |
| [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) | Moderada | C1 | Custo quadrático ao comparar posições |
| [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | Moderada | C2 e C3 | Injeção de delimitadores CSS |
| [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | Moderada | C2 e C3 | Estouro de pilha ao analisar seletores |
| [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | Moderada | C2 e C3 | Estouro de pilha ao serializar seletores |

O Astro carrega o SVGO ao executar o otimizador. O projeto mantém `experimental.svgOptimizer` desativado e não chama `svgoOptimizer()`. Não foi identificado caminho ativo para esses avisos no build ou no site estático. A resolução usa o lockfile, sem `overrides` nem `resolutions`.

O executor e o revisor devem repetir a auditoria e verificar as cadeias a cada mudança da árvore, novo aviso ou correção disponível e antes de habilitar qualquer otimização SVG. Manter o recurso desativado até nova avaliação. Retirar a exceção quando os avisos desaparecerem. Qualquer exposição ativa ou alerta adicional exige avaliação própria.

Na Sessão 7, `package-lock.json` permaneceu intocado e a auditoria confirmou novamente `0` críticos e exatamente os mesmos nove GHSAs, severidades e pacotes afetados da exceção S1.5-A.

**Produção ativa em `https://profmatheus.com` (Sessão 8 concluída em 2026-12-28).** A publicação ocorre pela branch `publicacao` a partir da `main` via `.github/workflows/publicar.yml` (`push` na `main` ignorando `docs/**` e `README.md`, além de `workflow_dispatch`, decisão `S8-1B`). Manter a validação de mídias e sanitização antes de novos conteúdos; o tratamento de imagens pelo Sätteri cobre somente parte desse trabalho.

A inspeção do Playwright confirmou que, com `CHROMIUM_PATH` ausente ou vazio, o teste usa o Chromium gerenciado pelo Playwright (validado na CI do GitHub Actions).

| Estado | Responsável | Evidência necessária |
| --- | --- | --- |
| Confirmada | Executor e revisor | Conferidas as dependências da 3A, a exceção S1.5-A e os hashes do build até a Sessão 7 (`8efc814`). |
| Confirmada | Matheus e revisor | CI verde na `main` (`8efc814`, `db2ff05`) e permissões de escrita restritas ao job `publicar`. |
| Confirmada | Matheus e executor | DNS, TLS dos dois hosts e `26/26` `[OK]` em `301`, `410`, `HSTS`, `CSP`, `COOP`/`CORP`, MIME, cache e `404` validados em produção via `.github/workflows/conferir-servidor.yml` (`db2ff05`), mais conferência visual no Safari/iPad. |
| Confirmada | Matheus | CDN desativada, backup manual completo do WordPress (arquivos + banco de dados) criado em `2026-12-28` às `15:18`, vínculo da Hostinger com `publicacao` (`2b23285`) com implantação automática ativa, `.htaccess` confirmado e `S8-1B` ativado. |

## Fila de trabalho

O acervo reúne 773 posts, 22 páginas importadas do WordPress e 1 página institucional nativa (`/aviso-de-privacidade-geral/`), totalizando 796 publicações, com 176 imagens otimizadas e 25 documentos próprios sanitizados.

| Estado | Responsável | Próxima ação e evidência de conclusão |
| --- | --- | --- |
| Integrada | Sessão 1.5 | Merge confirmado em `de0d037`. |
| Integrada | Sessão 2 | Merge confirmado em `0667494`. |
| Integrada | Sessão 3A | Piloto de 14 publicações integrado em `d6ff49d`. |
| Integrada | Sessão 3B | Importação integral integrada em `87aa10e`. |
| Integrada | Sessão 4 | Merge confirmado em `3519150` (176 mídias com 0 EXIF e ≤ 1600 px, 25 documentos próprios e exclusão de `2710`). |
| Integrada | Sessão 5 | Merge confirmado em `00b9ab4` (`46` categorias, `1.481` tags canônicas, `57` aliases D3, `/blog/page/2/`…`/31/`, `/2009/`…`/2020/`, `2.370` HTMLs). |
| Integrada | Sessão 6 | Merge confirmado em `70bf430415bc6065368de8af3bf0c227aa7137e5` (redirecionamentos `301`/`410`, `/rss.xml`, `/sitemap.xml`, `/robots.txt`). |
| Integrada | Sessão 7 | Merge confirmado em `8efc81414ee0b01d15c4dfe84cb2d52142213452` (sanitização `S7-1A`, `ARCHIVE_NOTICE` `S7-2A`, `/aviso-de-privacidade-geral/` `S7-3A`, pinagem SHA + `COOP`/`CORP` `S7-4B`, `check:server` e `docs/homologacao.md` `S7-5A`). |
| Concluída | Sessão 8 | Publicação na Hostinger (`publicacao` `2b23285` / `main@8efc814`), CDN desativada, backup manual (`15:18`), `conferir-servidor.yml` (`db2ff05`) com `26/26` `[OK]`, conferência visual (Safari/iPad) e ativação de `S8-1B` em `publicar.yml`. |
| Concluída | Sessão 9 | Documentação final (`README.md`, `docs/pendencias.md`, `docs/historico.md`, `docs/como-trabalhamos.md`), encerramento definitivo do projeto (`S9-3A` / `S9-5A` / `S9-6A`) e agendamento das duas ações manuais de retenção para `2027-01-04` (`S9-1B`, `S9-2A`). |

Ao concluir cada item, registrar evidência e sessão no histórico e atualizar esta fila. Novas pendências devem identificar responsável, dependência e critério de conclusão.
