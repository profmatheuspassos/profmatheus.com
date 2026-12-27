# Plano de migração do profmatheus.com

**Objetivo** — conservar o acervo publicado, as datas e os caminhos históricos e permitir novos textos por Markdown. Esta rodada termina na documentação. Cada etapa seguinte exige um plano revisado e aprovação antes da edição, conforme [como trabalhamos](como-trabalhamos.md).

A página publicada em `/` é **ID 177212 · Bem-Vindo!** Tem corpo próprio e usa o template padrão (`default`), sem indicação de template personalizado. Reservar `/` para essa página e `/artigos/` para a listagem de posts.

A página 177216 em `/blog/` tem corpo vazio no WXR. Conferir se o WordPress servia ali uma listagem dinâmica. Se confirmado, preservar essa função em `/blog/` e usar o mesmo conjunto de posts em `/artigos/`, com uma única URL canônica para a listagem.

## Sessões e critérios de aceite

Cada sessão parte da `main` após a integração anterior. Se houver bloqueio, registrar a evidência em [pendências](pendencias.md) e preservar o último estado válido. A revisão independente precede o merge de Matheus.

| Sessão | Trabalho e dependências | Critério de saída |
| --- | --- | --- |
| 0 · Descoberta | Conferir as três revisões, processar o WXR em ambiente privado e documentar arquitetura, governança e rotas. | Oito arquivos sanitizados, 810 chaves conciliadas, README intacto e decisões visíveis. |
| 1 · Base | Preparar Astro, Node, TypeScript, coleções, testes e CI de validação. Resolver D2 e separar validação de publicação. | Instalação reprodutível, testes e build limpo sem implantação pública. |
| 2 · Identidade | Aplicar os tokens da tese, navegação, tipografia e rodapé descritos em [arquitetura e design](arquitetura-e-design.md). | Revisar telas estreitas e largas, teclado, contraste, impressão, data e aviso com e sem valor. |
| 3 · Conteúdo | Resolver D5 e D6. Fazer piloto privado com raiz, página filha, data que cruza o mês, texto com embed e conteúdo vazio. Adaptar importador e esquema de páginas. Converter após aprovação do piloto. | Conferir 779 posts e 31 páginas, títulos, corpo, datas, links, metadados e hierarquia contra a fonte. Zero material restrito ou execução de plugin. |
| 4 · Mídias | Resolver D4 e aplicar o protocolo abaixo. | Manifesto sanitizado de arquivos autorizados, ausências e substituições. Conferir destaques, ícone, variantes e downloads. |
| 5 · Navegação | Resolver D3, reconstruir os 6 menus e 28 itens relevantes, conferir aliases e taxonomias usadas. | Navegação acessível e sem links órfãos. Justificar cada alteração editorial. |
| 6 · URLs | Resolver D1. Gerar rotas e manifesto de 301. Validar o [mapa](mapa-urls.md), arquivos, feeds, paginações e sitemap. | As 810 origens chegam ao conteúdo correto, sem duplicação, ciclos ou cadeias. Validar XML dos feeds e a ausência de conteúdo restrito em índices. |
| 7 · Homologação | Testar com servidor compatível com as regras de hospedagem, inclusive 404, CSP, HSTS, tipos de arquivo e cache. Conferir busca se ativa, acessibilidade, links externos e revisão visual. | Evidência por teste, pendências críticas resolvidas e procedimento de reversão ensaiado. |
| 8 · Publicação | Confirmar acesso, DNS, certificados, diretório de destino, backup restaurável e configuração da Hostinger. Habilitar a implantação de `publicacao` apenas na virada aprovada. | Conferir Actions, branch publicada, raiz, amostra de todas as famílias e as 810 URLs nos dois hosts. Registrar data e resultado da virada. |
| 9 · Limpeza | Após aceite em produção, conferir a retenção do backup privado e autorizações de remoção. | Limpar cópias temporárias e retirar `wp-export-tmp` com autorização específica de Matheus. Confirmar a operação, registrar retenção e atualizar histórico. |

## Protocolo para conteúdo e mídia

Usar o [inventário](inventario-wordpress.md#filas-de-revisão) como fila de trabalho. Comparar conteúdo e estrutura em ambiente privado. Preservar títulos, parágrafos, listas, legendas, citações, datas e links externos. Converter embeds em alternativas acessíveis e retirar coleta, scripts, pop-ups e comentários. Não preencher lacunas por inferência. Nunca enviar XML, dados cadastrais, comentários, rascunhos ou itens privados à branch, aos logs ou aos artefatos públicos. A revisão também abrange RSS, busca, textos alternativos e metadados.

O WXR não traz os binários. Dos 583 anexos, 8 são privados e ficam excluídos. Dos 575 herdados, há 574 URLs distintas. Tratar os registros em dois grupos.

| Grupo | Composição por extensão | Revisão |
| --- | --- | --- |
| 389 imagens | 257 JPG, 119 PNG, 10 JPEG e 3 GIF | Conferir resolução, variantes, autoria, consentimento, localização e metadados EXIF. |
| 186 outros arquivos | 145 PDF, 18 ZIP, 8 ICS, 5 DOCX, 3 WMV, 3 PPTX, 2 TXT, 1 DOC e 1 MP4 | Examinar conteúdo, anexos internos, comentários de revisão, dados de agenda, autoria, licenças e integridade. |

1. Obter em área privada o backup autorizado de uploads e selecionar somente caminhos verificados. Se necessário, recuperar individualmente arquivos públicos de origens conferidas, inclusive do host histórico do WordPress. Validar destinos após redirecionamentos. Interromper diante de autenticação ou origem duvidosa. Não enviar credenciais ao repositório.
2. Cruzar URL, dimensões, ID e contexto do texto. Revisar 305 correspondências possíveis, 270 sem referência detectada, o ícone e os 38 IDs de destaque sem cadastro de anexo. Investigar colisões com IDs privados sem buscar ou divulgar esses arquivos.
3. Medir bytes e calcular somas de integridade em privado. Deduplicar por conteúdo, validar MIME real e examinar arquivos antes de abrir ou descompactar. Revisar direitos autorais, permissão de redistribuição e privacidade antes de versionar qualquer binário. Manter os originais de preservação separados das cópias públicas.
4. Dimensionar o impacto no Git público e no deploy. Binários grandes ou alterados repetidamente aumentam o histórico e o custo de clonagem. Para material pesado autorizado, avaliar armazenamento separado com URL estável, backup e CSP compatível. Não publicar automaticamente a árvore de uploads. Versionar só derivados aprovados em caminhos próprios e redirecionar aliases antigos.
5. Validar cada recurso autorizado por status, tipo e conteúdo. Registrar ausências sem expor caminhos privados. Para falhas de recuperação, conservar o contexto e submeter a solução a Matheus antes da virada.

## Reversão e encerramento

Antes de substituir o WordPress, registrar em área privada a configuração ativa e a revisão do último artefato válido. Conferir a recuperação de arquivos e banco em ambiente isolado. Se houver falha de privacidade, indisponibilidade, quebra de rotas ou regressão crítica, suspender a implantação e restaurar a versão válida ou a instalação anterior conforme a fase. Revalidar raiz, URLs, feeds e HTTPS. Preservar os dados de recuperação até o aceite. Nunca usar o repositório público como backup.

## Decisões de Matheus

### D1 · Host canônico em aberto

- **A.** Usar `https://profmatheus.com`, base do XML e origem das 810 URLs editoriais. Redirecionar `https://www.profmatheus.com` por 301 para o domínio raiz.
- **B.** Usar `https://www.profmatheus.com`, endereço também mencionado por Matheus. Redirecionar `https://profmatheus.com` por 301 para o host com www.

**Recomendação A.** Preserva a origem do WXR. Conferir DNS, certificado para ambos os hosts e redirecionamentos atuais antes da decisão. Em qualquer opção, consolidar HTTP e host secundário em um único 301 para HTTPS canônico, preservando caminho e consulta válida. Alinhar canonical, links internos, sitemap e feeds.

### D2 · Busca estática

- **A.** Manter Pagefind local desde o lançamento e validar WebAssembly na CSP.
- **B.** Desativar a busca e remover índice, rota e permissões exclusivas.
- **C.** Adiar até avaliar o peso e a qualidade do índice em homologação.

**Recomendação A.** Favorece a consulta do acervo sem enviar os termos ao servidor. Ver [impacto na CSP](arquitetura-e-design.md).

### D3 · Taxonomias

- **A.** Preservar grafias e slugs de todo o cadastro. Mantém as inconsistências.
- **B.** Corrigir grafias e fundir duplicidades após revisão completa. Criar aliases para os caminhos anteriores.
- **C.** Consolidar somente duplicidades inequívocas, com aliases, e adiar correções ambíguas.

**Recomendação C.** Separa repetições verificáveis de possíveis escolhas editoriais.

### D4 · Origem das mídias

- **A.** Usar exclusivamente backup privado autorizado. Depende de sua cobertura histórica.
- **B.** Recuperar somente pelas URLs públicas autorizadas. Arquivos indisponíveis permanecerão ausentes.
- **C.** Priorizar o backup e completar lacunas com recuperação seletiva de fontes públicas verificadas.

**Recomendação C.** Há diferentes origens e referências sem anexo correspondente.

### D5 · Seis registros incompletos

- **A.** Preservar literalmente os campos vazios, adaptando a apresentação e o RSS para essa situação.
- **B.** Conferir a versão pública e recuperar elementos comprovados do tema ou dos plugins, documentando a origem.
- **C.** Reservar os caminhos e encaminhar os seis casos individualmente para revisão antes de publicar.

**Recomendação B.** Pode recuperar informação que o WXR não contém. Se a fonte não estiver disponível, registrar a lacuna para decisão individual.

### D6 · Privacidade dos textos públicos

- **A.** Suprimir todos os padrões sinalizados. Há risco de perder referências editoriais legítimas.
- **B.** Revisar os casos individualmente em privado, proteger dados restritos e conservar somente conteúdo autorizado.
- **C.** Isolar as publicações sinalizadas até a conclusão de uma revisão específica.

**Recomendação B.** Reduz falsos positivos e protege os dados identificados. Em todas as opções, impedir a entrada de dados protegidos no Git público.
