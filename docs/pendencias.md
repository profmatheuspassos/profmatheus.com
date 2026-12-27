# Pendências

**Próxima sessão proposta** — após revisão e merge da documentação por Matheus, partir da `main` atualizada e revisar o plano da sessão 1. Nenhuma implementação está autorizada por esta entrega.

## Decisões em aberto

### D1 · Host canônico em aberto

- **A.** Usar `https://profmatheus.com`, base do XML e origem das 810 URLs editoriais. Redirecionar `https://www.profmatheus.com` por 301 para o domínio raiz.
- **B.** Usar `https://www.profmatheus.com`, endereço também mencionado por Matheus. Redirecionar `https://profmatheus.com` por 301 para o host com www.

**Recomendação A.** Preserva a origem do WXR. Conferir DNS, certificado para ambos os hosts e redirecionamentos atuais antes da decisão. Em qualquer opção, consolidar HTTP e host secundário em um único 301 para HTTPS canônico, preservando caminho e consulta válida. Alinhar canonical, links internos, sitemap e feeds.

A página publicada em `/` é **ID 177212 · Bem-Vindo!** Tem corpo próprio e usa o template padrão (`default`), sem indicação de template personalizado. Reservar `/` para essa página e `/artigos/` para a listagem de posts.

A página 177216 em `/blog/` tem corpo vazio no WXR. Conferir se o WordPress servia ali uma listagem dinâmica. Se confirmado, preservar essa função em `/blog/` e usar o mesmo conjunto de posts em `/artigos/`, com uma única URL canônica para a listagem.

As recomendações são propostas. Matheus registra a escolha e a data no [histórico](historico.md). As [opções completas](plano-migracao.md#decisões-de-matheus) orientam a revisão.

| ID | Questão | Recomendação | Resolver antes de |
| --- | --- | --- | --- |
| D2 | Busca local | A · manter Pagefind e testar a CSP | Sessão 1 |
| D3 | Tags repetidas e grafias | C · consolidar duplicidades inequívocas com aliases | Sessão 5 |
| D4 | Recuperação de mídias | C · backup privado e recuperação seletiva | Sessão 4 |
| D5 | 1 título vazio e 5 corpos vazios | B · conferir elementos públicos na fonte | Sessão 3 |
| D6 | Possíveis dados pessoais em textos publicados | B · revisão individual privada | Sessão 3 |

## Fila de trabalho

| Estado | Responsável | Próxima ação e evidência de conclusão |
| --- | --- | --- |
| A revisar | Revisor e Matheus | Conferir os oito arquivos, as saídas e a ausência de alterações no README. Revisar a branch antes do merge. |
| Aberta | Executor das sessões 1 e 2 | Validar stack, build, coleções, identidade visual e chave única do rodapé. |
| Aberta | Matheus e executor da sessão 3 | Comparar os seis casos incompletos, tratar dados protegidos, 85 diferenças de dia UTC e recursos dinâmicos. Demonstrar paridade de 810 registros. |
| Aberta | Matheus e executor da sessão 4 | Confirmar backup, tamanho, licenças e privacidade. Revisar 38 IDs de destaque ausentes, colisões com privados, caminho repetido, ícone e host legado. |
| Aberta | Executor das sessões 5 e 6 | Conferir menus, termos, regras antigas, paginação, arquivos, feeds e rotas reais. Demonstrar equivalência após 301. |
| A confirmar | Matheus | Verificar hospedagem, DNS, TLS dos dois hosts, suporte a regras do servidor e implantação da branch `publicacao`. |
| Aberta | Executor e revisor das sessões 7 e 8 | Validar homologação, backup, reversão, segurança e publicação. Registrar testes em produção. |
| Aguardar aceite | Matheus | Autorizar separadamente a limpeza de `wp-export-tmp` após verificação da recuperação e da retenção privada. |

Ao concluir cada item, registrar evidência e sessão no histórico e atualizar esta fila. Novas pendências devem identificar responsável, dependência e critério de conclusão.
