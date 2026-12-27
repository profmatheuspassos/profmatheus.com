# Pendências

## Decisões fechadas na Sessão 1

As escolhas abaixo substituem as alternativas ainda apresentadas como abertas nos documentos de descoberta. A data e as evidências constam no [histórico](historico.md).

| ID | Escolha | Aplicação |
| --- | --- | --- |
| D1 | A | `https://profmatheus.com` como origem. HTTP e www recebem 301 direto com caminho e consulta preservados. |
| D2 | A | Pagefind local, sem worker, com WebAssembly na CSP. |
| S1-A | A | README em PT-BR com os comandos do projeto. |
| S1-B | A | CI em PR e push na `main`. Publicação manual apenas pela `main` até a virada aprovada na Sessão 8. |
| S1-C | A | Playwright e Chromium validam a busca com a CSP do build. |
| S1-D | Concluída | Diagnóstico dos avisos do npm, das dependências afetadas e da exposição no site e no build. |
| S1-E | B | Exceção temporária para manter as versões fixas neste PR. Avaliar a atualização na Sessão 1.5, antes da Sessão 2. |

## Decisões em aberto

As [opções completas](plano-migracao.md#decisões-de-matheus) orientam a revisão. As recomendações abaixo ainda dependem da decisão de Matheus.

| ID | Questão | Recomendação | Resolver antes de |
| --- | --- | --- | --- |
| D3 | Tags repetidas e grafias | C · consolidar duplicidades inequívocas com aliases | Sessão 5 |
| D4 | Recuperação de mídias | C · backup privado e recuperação seletiva | Sessão 4 |
| D5 | 1 título vazio e 5 corpos vazios | B · conferir elementos públicos na fonte | Sessão 3 |
| D6 | Possíveis dados pessoais em textos publicados | B · revisão individual privada | Sessão 3 |

## Segurança e operação

**S1-D.** O `npm audit` agrupou 27 avisos de segurança em nove pacotes da árvore de `astro@5.18.2`. O Astro recebeu classificação crítica pelo [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2), que envolve possível execução de código ao otimizar AVIF não confiável via Sharp. Os cinco pacotes de severidade alta são `css-select`, `domutils`, `sharp`, `zod` e `zod-to-ts`. Outros dois pacotes têm severidade moderada e um, baixa. Não foi identificado caminho de exploração pública direta no `dist/` técnico atual. O risco de processar entradas externas no build permanece.

**S1-E = B.** A exceção vale para a base técnica da Sessão 1. Enquanto o projeto usar `astro@5.18.2`, aplicar as quatro medidas de contenção.

1. Não publicar em produção. Manter `publicar.yml` exclusivamente em `workflow_dispatch` e não o disparar.
2. Não processar imagens não confiáveis com `sharp@0.34.5`.
3. Manter `experimental.svgo` desativado.
4. Sanitizar o HTML externo antes de incorporá-lo.

A inspeção do Playwright confirmou que, com `CHROMIUM_PATH` ausente ou vazio, o teste usa o Chromium gerenciado pelo Playwright. Confirmar esse comportamento no GitHub Actions ao abrir o PR.

| Estado | Responsável | Evidência necessária |
| --- | --- | --- |
| Programada | Executor e revisor da Sessão 1.5 | Em branch e PR próprios, avaliar Astro 7.5.3, Node ≥ 22.23.4, Vite 8 e Zod 4. Repetir a auditoria, o build e os testes, incluindo Chromium. Verificar se persistem avisos transitivos de `svgo@^4.1.0`. |
| A confirmar | Matheus e revisor | Conferir o resultado da CI no PR e após o merge. Confirmar permissões de escrita restritas à publicação e proteção da branch de destino. |
| A confirmar | Matheus e executor | Conferir DNS, TLS dos dois hosts e comportamento do servidor para 301, HSTS, CSP, MIME, cache e 404 na homologação. |
| A confirmar | Matheus | Confirmar acesso, backup restaurável, diretório de destino e vínculo da Hostinger com `publicacao`. Validar a transferência do .htaccess e só ativar o gatilho automático na virada aprovada. |

## Fila de trabalho

A raiz permanece reservada para a página 177212, com corpo próprio. A listagem de posts usará `/artigos/`. Conferir se `/blog/` (177216) servia uma listagem dinâmica. Se confirmado, preservar essa função e definir uma única URL canônica para a listagem.

| Estado | Responsável | Próxima ação e evidência de conclusão |
| --- | --- | --- |
| A revisar | Revisor e Matheus | Revisar a base técnica da Sessão 1, seus testes e as limitações registradas antes do merge. |
| Aberta | Executor da Sessão 2 | Após a avaliação da Sessão 1.5, planejar identidade visual, acessibilidade e aviso exclusivo do rodapé. Validar o aviso com texto e vazio. |
| Aberta | Matheus e executor da sessão 3 | Comparar os seis casos incompletos, tratar dados protegidos, 85 diferenças de dia UTC e recursos dinâmicos. Demonstrar paridade de 810 registros. |
| Aberta | Matheus e executor da sessão 4 | Confirmar backup, tamanho, licenças e privacidade. Revisar 38 IDs de destaque ausentes, colisões com privados, caminho repetido, ícone e host legado. |
| Aberta | Executor das sessões 5 e 6 | Conferir menus, termos, regras antigas, paginação, arquivos, feeds e rotas reais. Demonstrar equivalência após 301. |
| Aberta | Executor e revisor das sessões 7 e 8 | Validar homologação, backup, reversão, segurança e publicação. Registrar testes em produção. |
| Aguardar aceite | Matheus | Autorizar separadamente a limpeza de `wp-export-tmp` após verificação da recuperação e da retenção privada. |

Ao concluir cada item, registrar evidência e sessão no histórico e atualizar esta fila. Novas pendências devem identificar responsável, dependência e critério de conclusão.
