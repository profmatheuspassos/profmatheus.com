# Pendências

## Decisões fechadas nas Sessões 1, 1.5, 2 e 3A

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

## Decisões em aberto

As [opções completas](plano-migracao.md#decisões-de-matheus) orientam a revisão. As recomendações abaixo ainda dependem da decisão de Matheus.

| ID | Questão | Recomendação | Resolver antes de |
| --- | --- | --- | --- |
| D3 | Tags repetidas e grafias | C · consolidar duplicidades inequívocas com aliases | Sessão 5 |
| D4 | Recuperação de mídias | C · backup privado e recuperação seletiva | Sessão 4 |
| D5 | 1 título vazio e 5 corpos vazios | B · conferir elementos públicos na fonte | Sessão 3B |
| D6 | Possíveis dados pessoais em textos publicados | B · revisão individual privada | Sessão 3B |
| S3-C | Raiz e listagem de posts | Confirmar a função histórica de `/blog/` e escolher uma única URL canônica para a listagem | Sessão 3B |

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

Na Sessão 2, as auditorias JSON anteriores e posteriores à instalação exata de `@fontsource-variable/inter@5.3.0` e após a reinstalação limpa apresentaram os mesmos nove GHSAs, severidades e pacotes afetados. O lockfile acrescentou apenas a fonte. A exceção S1.5-A permanece inalterada.

**Produção continua bloqueada.** Não disparar `publicar.yml`. Manter o fluxo manual restrito à `main`, validar mídias antes do processamento e sanitizar HTML externo antes da importação. O tratamento de imagens pelo Sätteri cobre somente parte desse trabalho.

A inspeção do Playwright confirmou que, com `CHROMIUM_PATH` ausente ou vazio, o teste usa o Chromium gerenciado pelo Playwright. Confirmar esse comportamento no GitHub Actions ao abrir o PR.

| Estado | Responsável | Evidência necessária |
| --- | --- | --- |
| Em revisão | Executor e revisor | Conferir as duas dependências da 3A, a exceção S1.5-A e os hashes do build na revisão independente. |
| A confirmar | Matheus e revisor | Conferir o resultado da CI no PR e após o merge. Confirmar permissões de escrita restritas à publicação e proteção da branch de destino. |
| A confirmar | Matheus e executor | Conferir DNS, TLS dos dois hosts e comportamento do servidor para 301, HSTS, CSP, MIME, cache e 404 na homologação. |
| A confirmar | Matheus | Confirmar acesso, backup restaurável, diretório de destino e vínculo da Hostinger com `publicacao`. Validar a transferência do .htaccess e só ativar o gatilho automático na virada aprovada. |

## Fila de trabalho

A raiz provisória permanece intacta. A página 177212 tem corpo próprio e a 177216 está vazia no WXR. A escolha entre `/blog/` e `/artigos/` depende de S3-C.

| Estado | Responsável | Próxima ação e evidência de conclusão |
| --- | --- | --- |
| Integrada | Sessão 1.5 | Merge confirmado em `de0d037`. |
| Integrada | Sessão 2 | Merge confirmado em `0667494`. |
| Validada localmente | Executor da Sessão 3A | Piloto com 11 posts e 3 páginas, 17 HTMLs e 15 documentos indexados. Aguardar revisão independente e CI do PR. |
| Aberta | Matheus e executor da Sessão 3B | Resolver D5, D6 e S3-C em privado, decidir o destino da página técnica de plugin e conferir os 810 registros, incluindo os 85 posts e duas páginas com mudança de dia GMT. |
| Aberta | Executor da Sessão 3B | Rever a seleção em `scripts/piloto.mjs`, as exceções de links por origem e destino e as contagens dos verificadores. Avaliar a substituição da API de validação XML obsoleta antes de atualizar o parser. |
| Aberta | Matheus e executor da sessão 4 | Confirmar backup, tamanho, licenças e privacidade. Revisar 38 IDs de destaque ausentes, colisões com privados, caminho repetido, ícone e host legado. |
| Aberta | Executor das sessões 5 e 6 | Conferir menus, termos, regras antigas, paginação, arquivos, feeds e rotas reais. Demonstrar equivalência após 301. |
| Aberta | Executor e revisor das sessões 7 e 8 | Validar homologação, backup, reversão, segurança e publicação. Registrar testes em produção. |
| Aguardar aceite | Matheus | Autorizar separadamente a limpeza de `wp-export-tmp` após verificação da recuperação e da retenção privada. |

Ao concluir cada item, registrar evidência e sessão no histórico e atualizar esta fila. Novas pendências devem identificar responsável, dependência e critério de conclusão.
