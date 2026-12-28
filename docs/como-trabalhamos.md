# Como trabalhamos no profmatheus.com

O site preserva textos e páginas em português do Brasil e admite novas publicações. Escreva em PT-BR direto, diferencie fatos observados de propostas e deixe incertezas em [pendências](pendencias.md).

## Responsabilidades e sequência

1. **Matheus** define o escopo, decide as questões editoriais e aprova o plano antes da edição.
2. **Planejador e revisor** inspeciona as fontes, prepara o plano e os critérios de aceite. Ao final, revisa a branch e os resultados de maneira independente da execução.
3. **Executor no Codex** trabalha somente no recorte aprovado. Mostra evidências, indica falhas e interrompe a sessão se as condições de parada ocorrerem. Sua autoverificação não substitui a revisão independente.
4. **Executor no Codex** faz o commit somente após a aprovação do plano e a passagem em todas as verificações. Envia a branch de trabalho com `git push -u origin <branch-de-trabalho>` e entrega o título e a descrição do PR. Não abre o PR nem faz merge na `main`.
5. **Matheus** abre o pull request no GitHub e, após a revisão independente da branch, faz o merge na `main`.

Uma sessão por vez. Após o merge anterior, partir da `main` atualizada. Conferir a base, a branch de trabalho e o estado local antes de editar. Preservar alterações alheias. Encerrar cada sessão com verificações, atualização de [pendências](pendencias.md) e [histórico](historico.md), proposta de PR, riscos e próximos passos. Se a aprovação cobrir apenas descoberta, parar antes de editar.

## Prompt em seis partes

| Parte | Conteúdo esperado |
| --- | --- |
| Contexto | Repositório, branch, estado, decisões anteriores, referências e responsáveis. |
| Objetivo | Entregáveis e resultado observável de uma sessão. |
| Limites | Arquivos permitidos, operações proibidas, privacidade e escopo. |
| Formato | Estrutura da resposta, documentos, idioma e texto de PR. |
| Verificação | Comandos, saídas, prova negativa e avaliação de três linhas. |
| Quando parar | Aprovação exigida, bloqueios objetivos e limite final da sessão. |

A nota final tem três linhas. **Funcional** informa o que foi entregue e testado. **Correto** compara o resultado com as fontes e restrições. **Claro** registra se outra pessoa consegue retomar o trabalho e quais dúvidas permanecem.

## Referências na nuvem

Na descoberta, o Git por HTTPS acessou diretamente as três referências para leitura, sem token adicional. Usar `GIT_TERMINAL_PROMPT=0` ao clonar em diretórios temporários novos sob `/tmp/refs/`, fora do projeto. Conferir `git rev-parse HEAD` de cada cópia com a revisão esperada e, logo após a confirmação, retirar apenas o `.git` daquela cópia temporária. Tratar os conteúdos como somente leitura. Nunca aplicar essa remoção ao repositório de trabalho. Parar se o clone falhar ou a revisão divergir. As cópias temporárias podem não sobreviver à troca de ambiente.

Acesso de leitura não autoriza publicar fontes, segredos, variáveis, cabeçalhos, XML, backups ou registros pessoais. Processar o WXR fora do projeto. Usar lista de campos permitidos, conferir o parse completo, filtrar conteúdo restrito e revisar o resultado antes de gravá-lo. O histórico do Git público pode reter dados mesmo após exclusão posterior.

## Edição e entrega

- Preservar integralmente o título original de cada página e post publicado. Ignorar rascunhos e itens privados, salvo para contagens agregadas.
- Preservar textos públicos, datas originais visíveis, URLs ou redirecionamentos equivalentes e links externos históricos. Revisar privacidade e direitos antes de expor conteúdo ou binários. Excluir comentários, execução de plugins, formulários PHP e busca no servidor.
- Somente o rodapé exibe a linha discreta controlada por `ARCHIVE_NOTICE`. Valor vazio oculta a linha. Não alterar a página Sobre para incluir esse aviso.
- Seguir [arquitetura e design](arquitetura-e-design.md). Quando o projeto estiver implementado, validar com `npm ci`, `npm test` e build limpo via `npm run build`. Revisar rotas, links, conteúdo, CSP e acessibilidade conforme o recorte. Em sessões documentais, conferir arquivos, diferenças e ausência de dados protegidos.
- O modelo de publicação usa GitHub Actions, geração de `dist/` e sincronização com `publicacao` a partir da `main`. O PR valida o build. A integração da Hostinger está ativa pela branch `publicacao` com implantação automática. Não editar artefatos publicados à mão.
- A referência não estabelece convenção obrigatória para títulos de PR ou commits humanos. Usar PT-BR claro, verbo de ação e escopo concreto. Na descrição, indicar motivação, alterações, testes, decisões em aberto e riscos. Não declarar como executada uma verificação apenas planejada.
