# Inventário sanitizado do WordPress

**Prof. Matheus Passos** · Direito e Tecnologia · pt-BR · base `https://profmatheus.com`

[Publicações](#publicações) · [Filas de revisão](#filas-de-revisão) · [Mídias](#mídias) · [Taxonomias](#taxonomias) · [Mapa de URLs](mapa-urls.md)

## Fonte e integridade

Exportação WXR 1.2 de `wp-export-tmp` no commit `57e4fbcb3e02e07a7c659423d56170310de51bb7`. Uma única fonte XML, 26.074.241 bytes. Fechamento final `</rss>` conferido após retirar espaços finais. O Python leu todos os bytes e o ElementTree concluiu o parse da raiz RSS até o fim, com 1.448 itens no canal. Sem sinal de truncamento sintático. A completude da instalação em produção depende de conferência externa.

A análise ocorreu fora do repositório, em memória. A seleção editorial exige tipo post ou página, status publicado e ausência de senha. Nenhum publicado desses tipos estava protegido. Só os campos editoriais das tabelas e as estatísticas estruturais saem da análise. Itens restritos e comentários entram apenas em contagens. Não publicar o WXR, corpos, metadados brutos ou saídas de depuração.

## Tipos e estados

| Tipo WXR | Status | Itens |
| --- | --- | --- |
| attachment | inherit | 575 |
| attachment | private | 8 |
| custom_css | publish | 1 |
| ml-slide | publish | 8 |
| ml-slider | publish | 1 |
| nav_menu_item | publish | 28 |
| page | draft | 5 |
| page | private | 1 |
| page | publish | 31 |
| popup | publish | 2 |
| popup_theme | publish | 8 |
| post | publish | 779 |
| wp_global_styles | publish | 1 |
| **Total** | — | 1448 |

Dos 859 itens com status `publish`, 810 são editoriais e 49 são de navegação, configuração ou plugins. Há 575 anexos `inherit`, 5 rascunhos e 9 privados. No XML há zero agendados, pendentes, revisões, itens na lixeira ou rascunhos automáticos. A situação no servidor pode diferir.

**Comentários** — 657 registros, todos do tipo comentário. São 656 aprovados, 1 na lixeira, 0 pendentes, 0 spam, 0 pingbacks e 0 trackbacks. Nenhum será migrado.

## Publicações

São 779 posts de 16/06/2009 a 18/03/2020 e 31 páginas de 01/05/2007 a 12/08/2021. A data abaixo é a data civil de publicação do WordPress, ordenada dentro de cada tipo. Títulos têm entidades decodificadas e espaços normalizados. O travessão marca campo vazio. Cada publicação mantém integralmente seu título original. Rascunhos e itens privados entram apenas nas contagens agregadas, mesmo quando seus títulos coincidem com os de publicações. As categorias e tags aparecem pelos slugs originais para distinguir nomes repetidos. Os catálogos no fim associam cada slug ao rótulo.

A página publicada em `/` é **ID 177212 · Bem-Vindo!** Tem corpo próprio e usa o template padrão (`default`), sem indicação de template personalizado. Reservar `/` para essa página e `/artigos/` para a listagem de posts.

### Páginas publicadas · 31

| ID | Tipo | Data local | Título | Slug | URL original | Categorias | Tags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 8 | page | 2007-05-01 | Sobre o autor | sobre-o-autor | <https://profmatheus.com/sobre-o-autor/> | — | — |
| 2666 | page | 2011-11-09 | Sobre o site | sobre-o-site | <https://profmatheus.com/sobre-o-site/> | — | — |
| 3319 | page | 2014-02-13 | Livros | livros | <https://profmatheus.com/sobre-o-autor/livros/> | — | — |
| 177212 | page | 2017-04-25 | Bem-Vindo! | bem-vindo | <https://profmatheus.com/> | — | — |
| 177216 | page | 2017-04-25 | Blog | blog | <https://profmatheus.com/blog/> | — | — |
| 177261 | page | 2017-04-27 | Cursos | cursos | <https://profmatheus.com/sobre-o-autor/cursos/> | — | — |
| 177269 | page | 2017-04-27 | Inscreva-se! | inscreva-se-em-nossa-lista | <https://profmatheus.com/inscreva-se-em-nossa-lista/> | — | — |
| 177273 | page | 2017-04-27 | Contato | contato | <https://profmatheus.com/contato/> | — | — |
| 177320 | page | 2017-05-03 | Artigos publicados | artigos-publicados | <https://profmatheus.com/sobre-o-autor/artigos-publicados/> | — | — |
| 177462 | page | 2017-05-24 | Aviso de Privacidade Geral | aviso-de-privacidade-geral | <https://profmatheus.com/aviso-de-privacidade-geral/> | — | — |
| 177465 | page | 2017-05-24 | Termos de Uso do Site | termos-de-uso-do-site | <https://profmatheus.com/termos-de-uso-do-site/> | — | — |
| 177467 | page | 2017-05-24 | Termos de Uso dos Comentários | termos-de-uso-dos-comentarios | <https://profmatheus.com/termos-de-uso-dos-comentarios/> | — | — |
| 177830 | page | 2017-12-04 | Curso de Metodologia Científica | curso-de-metodologia-cientifica | <https://profmatheus.com/curso-de-metodologia-cientifica/> | — | — |
| 178066 | page | 2018-06-23 | Disclaimer | disclaimer | <https://profmatheus.com/disclaimer/> | — | — |
| 178128 | page | 2018-07-14 | Redes sociais do Prof. Matheus Passos | redes-sociais | <https://profmatheus.com/redes-sociais/> | — | — |
| 178210 | page | 2018-07-21 | Minha campanha no APOIA.se | minha-campanha-no-apoia-se | <https://profmatheus.com/minha-campanha-no-apoia-se/> | — | — |
| 178487 | page | 2018-08-08 | Termos e Condições | termos-e-condicoes | <https://profmatheus.com/termos-e-condicoes/> | — | — |
| 178788 | page | 2018-08-27 | Perfil | perfil | <https://profmatheus.com/perfil/> | — | — |
| 180918 | page | 2019-12-06 | Proteção de Dados | compendio-de-documentos-para-a-protecao-de-dados | <https://profmatheus.com/compendio-de-documentos-para-a-protecao-de-dados/> | — | — |
| 181204 | page | 2020-04-01 | Webinares gratuitos | webinares-gratuitos | <https://profmatheus.com/webinares-gratuitos/> | — | — |
| 181436 | page | 2020-06-02 | Painel | painel | <https://profmatheus.com/painel/> | — | — |
| 181777 | page | 2020-07-03 | Maratona de Proteção de Dados – Etapa M2 | m2 | <https://profmatheus.com/m2/> | — | — |
| 182044 | page | 2020-09-02 | Maratona de Proteção de Dados – Etapa M1 | maratona-de-protecao-de-dados-etapa-m1 | <https://profmatheus.com/maratona-de-protecao-de-dados-etapa-m1/> | — | — |
| 182067 | page | 2020-09-02 | Maratona de Proteção de Dados – Etapa M3 | maratona-de-protecao-de-dados-etapa-m3 | <https://profmatheus.com/maratona-de-protecao-de-dados-etapa-m3/> | — | — |
| 182082 | page | 2020-09-07 | WP Statistics Honey Pot Page &#91;2020-09-07 08:29:50&#93; | wp-statistics-honey-pot-page-2020-09-07-082950 | <https://profmatheus.com/wp-statistics-honey-pot-page-2020-09-07-082950/> | — | — |
| 182131 | page | 2020-09-25 | Cookies: definições gerais, o que são, tipos | aviso-de-cookies-definicoes-gerais-o-que-sao-tipos | <https://profmatheus.com/aviso-de-cookies-definicoes-gerais-o-que-sao-tipos/> | — | — |
| 182795 | page | 2021-05-04 | Aviso de Privacidade – Lista de emails | aviso-de-privacidade-lista-de-emails | <https://profmatheus.com/aviso-de-privacidade-lista-de-emails/> | — | — |
| 182812 | page | 2021-05-05 | Inscrição confirmada! | inscricao-confirmada | <https://profmatheus.com/inscricao-confirmada/> | — | — |
| 182814 | page | 2021-05-05 | Inscrição para M1 – Edição 2021 | inscricao-para-m1-edicao-2021-opcao-gratuita | <https://profmatheus.com/inscricao-para-m1-edicao-2021-opcao-gratuita/> | — | — |
| 183315 | page | 2021-08-12 | Curso Prático de DPO | curso-pratico-de-dpo | <https://profmatheus.com/curso-pratico-de-dpo/> | — | — |
| 183319 | page | 2021-08-12 | Privacy Bounty | privacy-bounty | <https://profmatheus.com/privacy-bounty/> | — | — |

### Posts publicados · 779

| ID | Tipo | Data local | Título | Slug | URL original | Categorias | Tags |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1651 | post | 2009-06-16 | Início dos trabalhos | inicio-dos-trabalhos | <https://profmatheus.com/2009/06/16/inicio-dos-trabalhos/> | politica | — |
| 1654 | post | 2009-06-21 | Onde há participação popular, há respostas políticas | onde-ha-participacao-popular-ha-respostas-politicas | <https://profmatheus.com/2009/06/21/onde-ha-participacao-popular-ha-respostas-politicas/> | participacao-politica, politica | brasil, imoralidade, jogo-politico, parlamentar, reino-unido |
| 1657 | post | 2009-06-22 | Sem participação não há democracia | sem-participacao-nao-ha-democracia | <https://profmatheus.com/2009/06/22/sem-participacao-nao-ha-democracia/> | democracia, participacao-politica, politica | brasil, despotismo-democratico, eu-nao-sabia, imoralidade, tocqueville |
| 1661 | post | 2009-06-23 | “Faça o que eu digo, não o que eu faço” | faca-o-que-eu-digo-nao-o-que-eu-faco | <https://profmatheus.com/2009/06/23/faca-o-que-eu-digo-nao-o-que-eu-faco/> | economia, politica | brasil, burocracia, carga-tributaria, imoralidade, participacao-politica, pobres |
| 1665 | post | 2009-06-24 | Trocar para não mudar | trocar-para-nao-mudar | <https://profmatheus.com/2009/06/24/trocar-para-nao-mudar/> | politica | ato-juridico, brasil, imoralidade, participacao-politica, patrimonialismo |
| 1667 | post | 2009-06-25 | O descolamento da Petrobras frente à realidade social brasileira | o-descolamento-da-petrobras-frente-a-realidade-social-brasileira | <https://profmatheus.com/2009/06/25/o-descolamento-da-petrobras-frente-a-realidade-social-brasileira/> | economia, politica | brasil, desigualdades-sociais, imoralidade, petrobras, pobres |
| 1669 | post | 2009-06-27 | A classe dirigente brasileira | a-classe-dirigente-brasileira | <https://profmatheus.com/2009/06/27/a-classe-dirigente-brasileira/> | historia, politica | brasil, classe-dirigente, democracia, elites, jogo-politico, participacao-politica, patrimonialismo |
| 1670 | post | 2009-07-03 | Sarney é o culpado? | sarney-e-o-culpado | <https://profmatheus.com/2009/07/03/sarney-e-o-culpado/> | corrupcao, politica | dem, eleicoes, imoralidade, lula, midia, participacao-politica, partidos-politicos, pmdb, presidencialismo, psdb, pt, senado-federal |
| 1672 | post | 2009-07-03 | Uma simples pergunta política | uma-simples-pergunta-politica | <https://profmatheus.com/2009/07/03/uma-simples-pergunta-politica/> | politica | corrupcao, pmdb, twitter |
| 1677 | post | 2009-07-09 | Um viva aos Estados Unidos da América | um-viva-aos-estados-unidos-da-america | <https://profmatheus.com/2009/07/09/um-viva-aos-estados-unidos-da-america/> | democracia, federalismo, historia, politica | americanos, eua, europa, montesquieu, participacao-politica, presidencialismo, republica, tocqueville |
| 1679 | post | 2009-07-14 | A Revolução Francesa e a apatia política do brasileiro | a-revolucao-francesa-e-a-apatia-politica-do-brasileiro | <https://profmatheus.com/2009/07/14/a-revolucao-francesa-e-a-apatia-politica-do-brasileiro/> | democracia, historia, participacao-politica, politica | brasil, desigualdades-sociais, europa, franca, franceses, idade-media, liberalismo, povo, revolucao-francesa |
| 1681 | post | 2009-07-15 | A política como ela é | a-politica-como-ela-e | <https://profmatheus.com/2009/07/15/a-politica-como-ela-e/> | autoritarismo, patrimonialismo, politica | brasil, constituicao, despotismo-democratico, elites, imoralidade, jogo-politico, lula, maquiavel, montesquieu, pmdb, poder-executivo, poder-legislativo, presidencialismo, pt, senado-federal |
| 1685 | post | 2009-07-16 | O pizzaiolo-mor | o-pizzaiolo-mor | <https://profmatheus.com/2009/07/16/o-pizzaiolo-mor/> | autoritarismo, politica | brasil, despotismo-democratico, jogo-politico, lula, pizza |
| 1687 | post | 2009-07-17 | Mais um capítulo na novela Sarney | mais-um-capitulo-na-novela-sarney | <https://profmatheus.com/2009/07/17/mais-um-capitulo-na-novela-sarney/> | corrupcao, participacao-politica, politica | brasil, imoralidade, jogo-politico, opiniao-publica, parlamentar, pmdb, povo, senado-federal |
| 1689 | post | 2009-07-17 | A imagem que sintetiza a vergonha | a-imagem-que-sintetiza-a-vergonha | <https://profmatheus.com/2009/07/17/a-imagem-que-sintetiza-a-vergonha/> | historia, imoralidade | collor, lula, politica |
| 1694 | post | 2009-07-20 | Democracia e sociedade | democracia-e-sociedade | <https://profmatheus.com/2009/07/20/democracia-e-sociedade/> | democracia, participacao-politica | representacao, tocqueville |
| 1696 | post | 2009-08-01 | As diferentes faces do Lulismo | as-diferentes-faces-do-lulismo | <https://profmatheus.com/2009/08/01/as-diferentes-faces-do-lulismo/> | democracia, imoralidade, politica | brasil, corrupcao, jogo-politico, lula, pmdb, senado-federal |
| 1698 | post | 2009-08-03 | Mais uma vergonha para o governo brasileiro | mais-uma-vergonha-para-o-governo-brasileiro | <https://profmatheus.com/2009/08/03/mais-uma-vergonha-para-o-governo-brasileiro/> | autoritarismo, democracia, politica-externa | brasil, despotismo-democratico, imoralidade, jogo-politico, lula, venezuela, vergonha |
| 1701 | post | 2009-08-03 | Brazil's kingmaker on the edge | brazils-kingmaker-on-the-edge | <https://profmatheus.com/2009/08/03/brazils-kingmaker-on-the-edge/> | politica | brasil, financial-times, jogo-politico, lula, partidos-politicos, pmdb, pt, senado-federal |
| 1703 | post | 2009-08-06 | O que você tem a ver com a corrupção? | o-que-voce-tem-a-ver-com-a-corrupcao | <https://profmatheus.com/2009/08/06/o-que-voce-tem-a-ver-com-a-corrupcao/> | corrupcao, democracia, imoralidade, politica | desigualdades-sociais |
| 1705 | post | 2009-08-07 | Deu no New York Times | deu-no-new-york-times | <https://profmatheus.com/2009/08/07/deu-no-new-york-times/> | corrupcao, imoralidade, politica | brasil, eleicoes, eua, lula, paralisia-institucional, petrobras, pmdb, pt |
| 1707 | post | 2009-08-07 | Poderia ser o fim... | poderia-ser-o-fim | <https://profmatheus.com/2009/08/07/poderia-ser-o-fim/> | politica | brasil, pmdb |
| 1711 | post | 2009-08-08 | Montesquieu e a República das Bananas do Brasil | montesquieu-e-a-republica-das-bananas-do-brasil | <https://profmatheus.com/2009/08/08/montesquieu-e-a-republica-das-bananas-do-brasil/> | historia, participacao-politica, politica | brasil, europa, franca, iluminismo, imoralidade, jogo-politico, montesquieu, pmdb, virtude |
| 1715 | post | 2009-08-09 | Porque nem só de análises vive este blog | porque-nem-so-de-analises-vive-este-blog | <https://profmatheus.com/2009/08/09/porque-nem-so-de-analises-vive-este-blog/> | politica | charges |
| 1721 | post | 2009-08-10 | E Sarney vai ficando | e-sarney-vai-ficando | <https://profmatheus.com/2009/08/10/e-sarney-vai-ficando/> | corrupcao, democracia, economia, historia, participacao-politica, politica | brasil, classe-dirigente, desigualdades-sociais, despotismo-democratico, eleicoes, elites, imoralidade, jogo-politico, lula, parlamentar, partidos-politicos, pmdb, povo, psdb, pt, socialismo |
| 1723 | post | 2009-08-16 | Dilemas na participação política | dilemas-na-participacao-politica | <https://profmatheus.com/2009/08/16/dilemas-na-participacao-politica/> | democracia, participacao-politica, politica | brasil, eleicoes, jogo-politico, midia, partidos-politicos, platao, pmdb, povo, psdb, pt |
| 1725 | post | 2009-08-18 | Eterna ausente | eterna-ausente | <https://profmatheus.com/2009/08/18/eterna-ausente/> | corrupcao, participacao-politica, politica | brasil, democracia, desigualdades-sociais, eleicoes, jogo-politico, partidos-politicos, povo |
| 1727 | post | 2009-08-20 | PMDB e PT apoiam criação de nova CPMF (com comentário ao final) | pmdb-e-pt-apoiam-criacao-de-nova-cpmf-com-comentario-ao-final | <https://profmatheus.com/2009/08/20/pmdb-e-pt-apoiam-criacao-de-nova-cpmf-com-comentario-ao-final/> | economia, participacao-politica, politica | brasil, camara-dos-deputados, carga-tributaria, dem, eleicoes, jogo-politico, lula, parlamentar, partidos-politicos, pmdb, pt |
| 1730 | post | 2009-08-21 | Rebaixando-se ao já rebaixado | rebaixando-se-ao-ja-rebaixado | <https://profmatheus.com/2009/08/21/rebaixando-se-ao-ja-rebaixado/> | imoralidade, politica | brasil, democracia, jogo-politico, lula, mercadante, parlamentar, partidos-politicos, pt, senado-federal |
| 1732 | post | 2009-08-22 | PT é refém de Lula | pt-e-refem-de-lula | <https://profmatheus.com/2009/08/22/pt-e-refem-de-lula/> | democracia, participacao-politica, politica | brasil, despotismo-democratico, dilma-rousseff, eleicoes, jogo-politico, jose-serra, lula, partidos-politicos, pmdb, psdb, pt |
| 1736 | post | 2009-08-27 | Os delírios da direita norte-americana | os-delirios-da-direita-norte-americana | <https://profmatheus.com/2009/08/27/os-delirios-da-direita-norte-americana/> | democracia, federalismo, participacao-politica, politica, politica-externa | americanos, classe-dirigente, desigualdades-sociais, economia, eleicoes, eua, jogo-politico, partidos-politicos, presidencialismo |
| 1738 | post | 2009-09-28 | Brasil, Honduras e uma constatação óbvia | brasil-honduras-e-uma-constatacao-obvia | <https://profmatheus.com/2009/09/28/brasil-honduras-e-uma-constatacao-obvia/> | autoritarismo, participacao-politica, politica-externa | brasil, constituicao, democracia, eleicoes, honduras, lula, onu, representacao |
| 1743 | post | 2009-09-28 | Projeto “ficha limpa” chega amanhã ao Congresso | projeto-ficha-limpa-chega-amanha-ao-congresso | <https://profmatheus.com/2009/09/28/projeto-ficha-limpa-chega-amanha-ao-congresso/> | corrupcao, democracia, participacao-politica, politica | brasil, congresso-nacional, constituicao, eleicoes, justica, representacao, stf |
| 1740 | post | 2009-09-29 | Entrevista | entrevista | <https://profmatheus.com/2009/09/29/entrevista/> | politica | desigualdades-sociais, eleicoes, estado, gandhi, jose-serra, lula, participacao-politica, povo, social-democracia |
| 1746 | post | 2009-10-05 | STF arquiva um processo contra parlamentar por semana | stf-arquiva-um-processo-contra-parlamentar-por-semana | <https://profmatheus.com/2009/10/05/stf-arquiva-um-processo-contra-parlamentar-por-semana/> | corrupcao, politica | brasil, camara-dos-deputados, denuncias, imoralidade, jogo-politico, oab, parlamentar, senado-federal, stf |
| 1748 | post | 2009-10-10 | Mais personalização da política brasileira | mais-personalizacao-da-politica-brasileira | <https://profmatheus.com/2009/10/10/mais-personalizacao-da-politica-brasileira/> | democracia, participacao-politica, politica | brasil, camara-dos-deputados, eleicoes, eneas, famosos, jogo-politico, partidos-politicos, personalismo, representacao, senado-federal, sistema-eleitoral, tse |
| 1750 | post | 2009-10-14 | Desencadeia-se a Crise dos Mísseis | desencadeia-se-a-crise-dos-misseis | <https://profmatheus.com/2009/10/14/desencadeia-se-a-crise-dos-misseis/> | historia, politica, politica-externa | armas-nucleares, casa-branca, cia, cuba, estados-unidos, eua, fidel-castro, guerra-fria, kgb, kremlin, moscou, sam, turquia, uniao-sovietica, urss, washington |
| 1757 | post | 2009-10-15 | A igualdade do século XXI | a-igualdade-do-seculo-xxi | <https://profmatheus.com/2009/10/15/a-igualdade-do-seculo-xxi/> | economia, historia, politica, politica-externa | bem-estar, capitalismo, desigualdades-sociais, eric-hobsbawm, estados-unidos, eua, europa, liberalismo, mikhail-gorbachev, seculo-xxi, socialismo, uniao-europeia, uniao-sovietica, urss |
| 1759 | post | 2009-10-15 | Curiosidade do pensamento do brasileiro | curiosidade-do-pensamento-do-brasileiro | <https://profmatheus.com/2009/10/15/curiosidade-do-pensamento-do-brasileiro/> | democracia, participacao-politica, patrimonialismo, politica | brasil, carga-tributaria, cidadania, concursos, economia, eua, impostos, pobres, povo, representacao, sociedade-civil |
| 1761 | post | 2009-10-16 | Sobre o crescimento do Brasil | sobre-o-crescimento-do-brasil | <https://profmatheus.com/2009/10/16/sobre-o-crescimento-do-brasil/> | economia, politica, politica-externa, relacoes-internacionais | banco-mundial, brasil, bric, china, crise, desigualdades-sociais, dolar, espanha, estados-unidos, eua, euro, europa, fhc, fmi, india, japao, lula, midia, pobres, pobreza, russia |
| 1763 | post | 2009-10-17 | Revisitando minha infância | revisitando-minha-infancia | <https://profmatheus.com/2009/10/17/revisitando-minha-infancia/> | autoritarismo, cidadania, democracia, historia, participacao-politica, politica | brasil, civismo, constituicao, emc, filosofia, filosofo, jogo-politico, nacionalismo, ospb, platao, povo, redemocratizacao, representacao, sistema-eleitoral, sistema-proporcional |
| 1765 | post | 2009-10-19 | Sobre jequitibás e eucaliptos | sobre-jequitibas-e-eucaliptos | <https://profmatheus.com/2009/10/19/sobre-jequitibas-e-eucaliptos/> | cidadania, politica-externa | educacao, politica |
| 1778 | post | 2009-10-20 | Entrevista com Bruno Kazuhiro | entrevista-com-bruno-kazuhiro | <https://profmatheus.com/2009/10/20/entrevista-com-bruno-kazuhiro/> | cidadania, politica | bruno-kazuhiro, capitalismo, comunismo, dem, direita, entrevistas, esquerda, liberalismo, perspectiva-politica, pmdb, psdb, pt, socialismo |
| 1781 | post | 2009-10-22 | ... E Lula fala | e-lula-fala | <https://profmatheus.com/2009/10/22/e-lula-fala/> | democracia, economia, federalismo, politica | brasil, burguesia, camara-dos-deputados, carga-tributaria, corrupcao, crise, dem, dilma-rousseff, dolar, eleicoes, embraer, fernando-collor, impostos, imprensa, jogo-politico, jose-sarney, jose-serra, juros, lula, participacao-politica, partidos-politicos, petrobras, pmdb, pobres, poupanca, povo, psdb, pt, renan-calheiros, representacao, senado-federal, vale |
| 1783 | post | 2009-10-24 | As eleições e o mercado | as-eleicoes-e-o-mercado | <https://profmatheus.com/2009/10/24/as-eleicoes-e-o-mercado/> | cidadania, democracia, economia, participacao-politica, politica | capitalismo, eleicoes, liberalismo, lula, mercado, partidos-politicos, plebiscito, povo, psdb, pt, representacao, socialismo |
| 1785 | post | 2009-10-26 | Considerações sobre liberdade e igualdade (I) | consideracoes-sobre-liberdade-e-igualdade-i | <https://profmatheus.com/2009/10/26/consideracoes-sobre-liberdade-e-igualdade-i/> | democracia, politica | estado, igualdade, liberalismo, liberdade, teoria-politica |
| 1787 | post | 2009-10-27 | Considerações sobre liberdade e igualdade (II) | consideracoes-sobre-liberdade-e-igualdade-ii | <https://profmatheus.com/2009/10/27/consideracoes-sobre-liberdade-e-igualdade-ii/> | democracia, politica | estado, igualdade, liberalismo, liberdade, teoria-politica |
| 1789 | post | 2009-10-28 | Considerações sobre liberdade e igualdade (III) | consideracoes-sobre-liberdade-e-igualdade-iii | <https://profmatheus.com/2009/10/28/consideracoes-sobre-liberdade-e-igualdade-iii/> | democracia, politica | estado, igualdade, liberalismo, liberdade, teoria-politica |
| 1793 | post | 2009-10-31 | Os aparelhos ideológicos do estado | os-aparelhos-ideologicos-do-estado | <https://profmatheus.com/2009/10/31/os-aparelhos-ideologicos-do-estado/> | cidadania, democracia, economia, politica | capitalismo, classe-dirigente, desigualdades-sociais, estado, liberalismo, liberdade, socialismo, teoria-politica |
| 1795 | post | 2009-11-01 | Democracia à lá Afeganistão | democracia-a-la-afeganistao | <https://profmatheus.com/2009/11/01/democracia-a-la-afeganistao/> | democracia, politica, politica-externa | afeganistao, constituicao, despotismo-democratico, eleicoes, imoralidade, jogo-politico, participacao-politica, representacao |
| 1798 | post | 2009-11-02 | Momentos históricos | momentos-historicos | <https://profmatheus.com/2009/11/02/momentos-historicos/> | cidadania, democracia, historia, politica, politica-externa, relacoes-internacionais | alemanha, berlim, bush, comunismo, estados-unidos, eua, europa, george-bush, gorbachev, guerra-fria, helmut-kohl, igualdade, kohl, liberdade, mikhail-gorbachev, mitterand, muro-de-berlim, obama, povo, socialismo, thatcher, uniao-sovietica, urss |
| 1802 | post | 2009-11-06 | Quem deve vigiar | quem-deve-vigiar | <https://profmatheus.com/2009/11/06/quem-deve-vigiar/> | democracia, imoralidade, politica | brasil, claudio-weber-abramo, corrupcao, dem, desigualdades-sociais, executivo, jogo-politico, judiciario, lula, obras, oposicao, pac, parlamento, partidos-politicos, tcu |
| 1805 | post | 2009-11-06 | Notícias de Berlim | noticias-de-berlim | <https://profmatheus.com/2009/11/06/noticias-de-berlim/> | democracia, historia, politica, politica-externa, relacoes-internacionais | alemanha, berlim, comunismo, estados-unidos, eua, europa, george-bush, helmut-kohl, mikhail-gorbachev, moscou, redemocratizacao, uniao-sovietica, urss |
| 1808 | post | 2009-11-07 | 07 de novembro de 1917 | 07-de-novembro-de-1917 | <https://profmatheus.com/2009/11/07/07-de-novembro-de-1917/> | historia | comunismo, europa, imperio-russo, revolucao, revolucao-russa, russia |
| 1810 | post | 2009-11-08 | Notícias de Berlim (2) | noticias-de-berlim-2 | <https://profmatheus.com/2009/11/08/noticias-de-berlim-2/> | democracia, historia, politica, relacoes-internacionais | alemanha, angela-merkel, berlim, bush, economia, estados-unidos, eua, europa, franca, george-bush, gorbachev, guerra-fria, helmut-kohl, kohl, mikhail-gorbachev, muro-de-berlim, pacto-de-varsovia, reino-unido, segunda-guerra-mundial, uniao-sovietica, urss |
| 1812 | post | 2009-11-09 | Sobre o Muro de Berlim (1) | sobre-o-muro-de-berlim-1 | <https://profmatheus.com/2009/11/09/sobre-o-muro-de-berlim-1/> | democracia, historia, participacao-politica, politica, relacoes-internacionais | alemanha, berlim, capitalismo, comunismo, economia, estados-unidos, eua, europa, fim-da-historia, franca, liberalismo, liberdade, mikhail-gorbachev, muro-de-berlim, reino-unido, socialismo, terrorismo, uniao-sovietica, urss |
| 1815 | post | 2009-11-11 | Apagão de ideias | apagao-de-ideias | <https://profmatheus.com/2009/11/11/apagao-de-ideias/> | democracia, politica | apagao, brasil, demagogia, despotismo-democratico, direita, eleicoes, esquerda, fhc, intolerancia, itaipu, jogo-politico, lula, partidos-politicos, personalismo, povo, representacao |
| 1818 | post | 2009-11-11 | Concretização do apagão de ideias | concretizacao-do-apagao-de-ideias | <https://profmatheus.com/2009/11/11/concretizacao-do-apagao-de-ideias/> | politica | apagao, argentina, canada, demagogia, estados-unidos, eua, franca, itaipu, italia, jogo-politico, venezuela |
| 1822 | post | 2009-11-23 | Lula recebe líder do Irã em visita cercada de polêmica | lula-recebe-lider-do-ira-em-visita-cercada-de-polemica | <https://profmatheus.com/2009/11/23/lula-recebe-lider-do-ira-em-visita-cercada-de-polemica/> | politica-externa, relacoes-internacionais | ahmadinejad, america-latina, bolivia, brasil, comercio, conselho-de-seguranca, eleicoes, estados-unidos, eua, faixa-de-gaza, hamas, hezbollah, holocausto, homossexuais, ira, israel, jose-sarney, judaismo, libano, lula, michel-temer, onu, oriente-medio, palestina, pmdb, revolucao-islamica, sarney, temer, venezuela |
| 1824 | post | 2009-11-24 | Sobre Ahmadinejad | sobre-ahmadinejad | <https://profmatheus.com/2009/11/24/sobre-ahmadinejad/> | autoritarismo, democracia, politica-externa, relacoes-internacionais | ahmadinejad, arendt, dignidade-humana, direitos-humanos, etica, hannah-arendt, holocausto, ira, mahmoud-ahmadinejad, max-weber, moral, ocidente, principios, voltaire, weber |
| 1826 | post | 2009-11-25 | O Brasil e o FMI | o-brasil-e-o-fmi | <https://profmatheus.com/2009/11/25/o-brasil-e-o-fmi/> | economia, politica, politica-externa | brasil, bric, brics, china, fmi, guido-mantega, india, mantega, russia |
| 1829 | post | 2009-11-27 | Os dois lados da mesma moeda | os-dois-lados-da-mesma-moeda | <https://profmatheus.com/2009/11/27/os-dois-lados-da-mesma-moeda/> | economia, politica-externa, relacoes-internacionais | brasil, desenvolvimento, educacao, estados-unidos, etica, eua, europa, fmi, g20, influencia, prestigio, saude, sistema-politico-internacional |
| 1832 | post | 2009-12-01 | Sobre corrupção | sobre-corrupcao | <https://profmatheus.com/2009/12/01/sobre-corrupcao/> | cidadania, corrupcao, democracia, imoralidade, participacao-politica, politica | barack-obama, brasil, caixa-2, caixa-dois, costa-rica, dem, democratas, estados-unidos, eua, impunidade, inglaterra, mirian-leitao, obama, peru, psdb, pt, transparencia, transparencia-brasil |
| 1833 | post | 2009-12-01 | Tratado de Lisboa entra em vigor | tratado-de-lisboa-entra-em-vigor | <https://profmatheus.com/2009/12/01/tratado-de-lisboa-entra-em-vigor/> | democracia, politica, politica-externa | amsterdam, belgica, berlim, bloco-europeu, direitos-fundamentais, estado, europa, instituicoes-politicas, justica, lisboa, maastricht, nice, parlamento-europeu, polonia, reino-unido, republica-tcheca, roma, tratado-de-lisboa, ue, uniao-europeia |
| 1837 | post | 2009-12-05 | Outra visão sobre Ahmadinejad | outra-visao-sobre-ahmadinejad | <https://profmatheus.com/2009/12/05/outra-visao-sobre-ahmadinejad/> | democracia, politica-externa, relacoes-internacionais | africa, ahmadinejad, america-latina, arabia-saudita, brasil, cristianismo, estados-unidos, eua, islamismo, israel, judaismo, libia, mahmoud-ahmadinejad, midia, petroleo, religiao, tolerancia |
| 1835 | post | 2009-12-07 | Aquilo que é invisível para os olhos | aquilo-que-e-invisivel-para-os-olhos | <https://profmatheus.com/2009/12/07/aquilo-que-e-invisivel-para-os-olhos/> | corrupcao, imoralidade, politica | antoine-de-saint-exupery, arruda, camara-legislativa-do-distrito-federal, dem, df, distrito-federal, durval-barbosa, globo, go, goias, governo-federal, joaquim-roriz, jose-roberto-arruda, lula, mg, minas-gerais, o-pequeno-principe, pmdb, policia-federal, pt, rede-globo, roriz, saint-exupery |
| 1839 | post | 2009-12-09 | Panetones na Redação | panetones-na-redacao | <https://profmatheus.com/2009/12/09/panetones-na-redacao/> | imoralidade, politica | arruda, audio, biblia, brasilia, correio-braziliense, corrupcao, dem, democratas, deus, df, distrito-federal, folha, folha-de-s-paulo, folha-de-sao-paulo, gdf, genesis, governo-do-distrito-federal, jornais, jornalismo, jose-roberto-arruda, midia, moises, o-estado-de-s-paulo, o-estado-de-sao-paulo, o-globo, oab, ordem-dos-advogados-do-brasil, panetonegate, pdt, pf, policia-federal, pt, rio, rio-de-janeiro, rj, sao-paulo, sp, stj, videos |
| 1841 | post | 2009-12-10 | ‘Demoqratia’, indeed | demoqratia-indeed | <https://profmatheus.com/2009/12/10/demoqratia-indeed/> | cultura, democracia, historia, politica, relacoes-internacionais | 11-de-setembro, 911, albaneses, alemanha, arabes, cairo, cristianismo, eleicoes, europa, franca, islamismo, minaretes, muculmanos, ocidente, opressao, oriente-medio, palestina, palestinos, plebiscito, secularismo, suica |
| 1845 | post | 2009-12-11 | A democracia | a-democracia | <https://profmatheus.com/2009/12/11/a-democracia/> | autoritarismo, democracia | hipocrisia, islamismo, liberdade, midia, ocidente, suica, tirania, tocqueville |
| 1843 | post | 2009-12-12 | O maior problema do século XXI | o-maior-problema-do-seculo-xxi | <https://profmatheus.com/2009/12/12/o-maior-problema-do-seculo-xxi/> | cidadania, economia, politica | agua, argentina, banco-mundial, bolivia, brasil, clima, colombia, direitos, equador, evo-morales, exploracao, legislacao, lei, mineracao, mobilizacao, mudanca-climatica, multinacionais, onu, peru, transnacionais, uruguai |
| 1847 | post | 2009-12-14 | Uma simples crise nas bolsas ou uma crise do capitalismo? | uma-simples-crise-nas-bolsas-ou-uma-crise-do-capitalismo | <https://profmatheus.com/2009/12/14/uma-simples-crise-nas-bolsas-ou-uma-crise-do-capitalismo/> | economia, politica | america-latina, argentina, bolsa-de-valores, bolsas, bolsas-de-valores, capitalismo, cotacao, cotacoes, crise-economica, japao, mais-valia, menos-valia, regulacao, riscos, titulo |
| 1850 | post | 2009-12-15 | Cristina Kirchner é ameaçada de morte (com comentários) | cristina-kirchner-e-ameacada-de-morte-com-comentarios | <https://profmatheus.com/2009/12/15/cristina-kirchner-e-ameacada-de-morte-com-comentarios/> | autoritarismo, cidadania, democracia, politica | ameacas, argentina, brasil, casa-rosada, chile, constituicao, cristina-kirchner, direitos-humanos, ditadura, ditadura-militar-argentina, governo, indenizacoes, justica, kirchner, militares, militarismo, regime-militar, republica |
| 1852 | post | 2009-12-18 | Sociedade civil traz voz do povo à Cúpula do Clima em Copenhague | sociedade-civil-traz-voz-do-povo-a-cupula-do-clima-em-copenhague | <https://profmatheus.com/2009/12/18/sociedade-civil-traz-voz-do-povo-a-cupula-do-clima-em-copenhague/> | cidadania, democracia, politica, relacoes-internacionais | clima, compenhague, cop-15, dinamarca, mudanca-climatica, ongs, onu |
| 1854 | post | 2009-12-19 | Ausência temporária | ausencia-temporaria | <https://profmatheus.com/2009/12/19/ausencia-temporaria/> | cultura, historia | egito, turquia, ucrania, viagens |
| 1857 | post | 2010-01-26 | Aos poucos, o retorno | aos-poucos-o-retorno | <https://profmatheus.com/2010/01/26/aos-poucos-o-retorno/> | cultura, economia, politica | blog, egito, retorno, turquia, ucrania |
| 1859 | post | 2010-01-29 | Publicações destacam destino dos negros na Alemanha nazista | publicacoes-destacam-destino-dos-negros-na-alemanha-nazista | <https://profmatheus.com/2010/01/29/publicacoes-destacam-destino-dos-negros-na-alemanha-nazista/> | historia | adolf-hitler, alemanha, hitler, judeus, nazismo, negros, terceiro-reich |
| 1862 | post | 2010-02-01 | Crescimento de Dilma confirma campanha, diz tucano (com breve comentário ao final) | crescimento-de-dilma-confirma-campanha-diz-tucano-com-breve-comentario-ao-final | <https://profmatheus.com/2010/02/01/crescimento-de-dilma-confirma-campanha-diz-tucano-com-breve-comentario-ao-final/> | politica | brasilia, ciro-gomes, dilma, dilma-rousseff, jose-serra, marina-silva, psb, psdb, pt, pv, sao-paulo, sergio-guerra, serra |
| 1864 | post | 2010-02-03 | Justiça gramatical | justica-gramatical | <https://profmatheus.com/2010/02/03/justica-gramatical/> | cidadania, corrupcao, democracia, imoralidade, politica | direito, justica, operacao-castelo-de-areia, operadores-do-direito, policia-federal, stj, superior-tribunal-de-justica, terrorismo |
| 1866 | post | 2010-02-06 | Egito - terra de contrastes | egito-terra-de-contrastes | <https://profmatheus.com/2010/02/06/egito-terra-de-contrastes/> | cultura | aswan, cairo, economia, egito, islamismo, luxor, perspectiva-politica, politica, sociedade, turquia, ucrania, viagem |
| 1871 | post | 2010-02-08 | PT, PSDB, eleições e mais do mesmo | pt-psdb-eleicoes-e-mais-do-mesmo | <https://profmatheus.com/2010/02/08/pt-psdb-eleicoes-e-mais-do-mesmo/> | participacao-politica, politica | bolsa-familia, brasil, dem, dilma, dilma-rousseff, educacao, eleicoes, imprensa, infraestrutura, jogo-politico, jogo-sujo, jose-serra, lula, maranhao, partidos-politicos, pmdb, politica-brasileira, psdb, psol, pt, sao-paulo, saude, serra, terrorismo-eleitoral |
| 1876 | post | 2010-02-08 | Eleições na Ucrânia (em inglês) | eleicoes-na-ucrania-em-ingles | <https://profmatheus.com/2010/02/08/eleicoes-na-ucrania-em-ingles/> | democracia, participacao-politica, politica-externa | eleicoes, revolucao-laranja, russia, tymoshenko, ucrania, ukraine, victor-yuschenko, viktor-yanukovich, yanukovich, yulia-tymoshenko, yuschenko |
| 1878 | post | 2010-02-09 | De quem é a culpa? | de-quem-e-a-culpa | <https://profmatheus.com/2010/02/09/de-quem-e-a-culpa/> | cidadania, corrupcao, democracia, imoralidade, participacao-politica, politica | arruda, camara-legislativa-do-distrito-federal, df, direita, distrito-federal, ditadura, economia, esquerda, executivo, gdf, governo-do-distrito-federal, inflacao, jose-roberto-arruda, judiciario, legislativo, milagre-brasileiro, partidos-politicos, plano-real, poder-executivo, poder-judiciario, poder-legislativo, politica-brasileira, redemocratizacao, reforma-do-estado, twitter |
| 1880 | post | 2010-02-11 | Pecado capital | pecado-capital | <https://profmatheus.com/2010/02/11/pecado-capital/> | democracia, economia, historia, politica | bill-clinton, brasil, clinton, dilma, dilma-rousseff, direita, esquerda, fernando-henrique-cardoso, fhc, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, liberalismo, lula, neoliberalismo, o-estado-de-s-paulo, o-estado-de-sao-paulo, plebiscito, republica, salario, salario-minimo, serra, tucanos, vaidade |
| 1882 | post | 2010-02-23 | Quem tem medo da intervenção federal? | quem-tem-medo-da-intervencao-federal | <https://profmatheus.com/2010/02/23/quem-tem-medo-da-intervencao-federal/> | cidadania, democracia, federalismo, politica | arruda, brasil, carlos-mario-velloso, df, direito, direito-constitucional, distrito-federal, intervencao-federal, jose-roberto-arruda, jurisprudencia, liberdade, stf, supremo-tribunal-federal |
| 1885 | post | 2010-02-23 | Democracia não tolera discriminação | democracia-nao-tolera-discriminacao | <https://profmatheus.com/2010/02/23/democracia-nao-tolera-discriminacao/> | cidadania, democracia | camara-dos-deputados, constituicao, desrespeito, direito, direito-penal, direitos-humanos, discriminacao, estado, estado-democratico, estatuto-do-idoso, homofobia, legislador, ministerio-publico, plc-122, pt, segunda-guerra-mundial, senado-federal, sociedade, sociedade-brasileira |
| 1888 | post | 2010-02-25 | Ukraine's new president | ukraines-new-president | <https://profmatheus.com/2010/02/25/ukraines-new-president/> | democracia, economia, participacao-politica, politica | bruxelas, coalizao-parlamentar, constituicao, eleicoes, ideologia, igreja-ortodoxa-russa, kiev, moscou, parlamento, partidos-politicos, putin, reforma-do-estado, reforma-economica, russia, tymoshenko, ucrania, viktor-yanukovich, vladimir-putin, yanukovich, yulia-tymoshenko |
| 1891 | post | 2010-02-28 | Egito -- terra de contrastes (II) | egito-terra-de-contrastes-ii | <https://profmatheus.com/2010/02/28/egito-terra-de-contrastes-ii/> | cultura, democracia, economia, historia, midia, participacao-politica, politica | aswan, cairo, ditadura, egito, eleicoes, estado-democratico, hosni-mubarak, islamismo, luxor, mcdonalds, metro, mubarak, muculmanos, partidos-politicos, perspectiva-politica, religiao |
| 1893 | post | 2010-03-01 | Notícias do STF | noticias-do-stf | <https://profmatheus.com/2010/03/01/noticias-do-stf/> | cidadania, cultura, democracia, historia, politica | anencefalia, audiencia-publica, biosseguranca, cotas, cotas-raciais, dem, democratas, oab, ordem-dos-advogados-do-brasil, partidos-politicos, pneus, saude, stf, superior-tribunal-federal, ufrgs, unb, universidade-de-brasilia, universidade-federal-do-rio-grande-do-sul |
| 1896 | post | 2010-03-02 | Transferência de votos no Brasil (?) | transferencia-de-votos-no-brasil | <https://profmatheus.com/2010/03/02/transferencia-de-votos-no-brasil/> | democracia, participacao-politica, politica | aloizio-mercadante, camara-dos-deputados, candido-vaccarezza, ciro-gomes, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, lula, marina-silva, mercadante, pmdb, psb, pt, pv, sao-paulo, senado-federal, serra, vaccarezza, votos |
| 1899 | post | 2010-03-05 | Dilma Rousseff lidera entre os que recebem o Bolsa Família | dilma-rousseff-lidera-entre-os-que-recebem-o-bolsa-familia | <https://profmatheus.com/2010/03/05/dilma-rousseff-lidera-entre-os-que-recebem-o-bolsa-familia/> | democracia, economia, eleicoes-2010, politica | bolsa-familia, ciro-gomes, datafolha, dilma, dilma-rousseff, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, lula, marina-silva, psb, psdb, pt, pv, serra |
| 1902 | post | 2010-03-09 | Irresponsabilidade do presidente | irresponsabilidade-do-presidente | <https://profmatheus.com/2010/03/09/irresponsabilidade-do-presidente/> | cidadania, economia, politica | aquecimento-global, brasil, consumo, consumo-interno, eua, europa, governo-brasileiro, lula, meio-ambiente, midia, petroleo, poluicao, rio, rio-de-janeiro, sao-paulo, transporte-publico |
| 1904 | post | 2010-03-10 | Lula e os Direitos Humanos | lula-e-os-direitos-humanos | <https://profmatheus.com/2010/03/10/lula-e-os-direitos-humanos/> | cidadania, politica, politica-externa | brasil, brasilia, cuba, direitos-humanos, lula, orlando-zapata, palacio-do-planalto, pps, presos-comuns, presos-politicos, pt, sao-paulo |
| 1908 | post | 2010-03-12 | Lula e os Direitos Humanos (II) | lula-e-os-direitos-humanos-ii | <https://profmatheus.com/2010/03/12/lula-e-os-direitos-humanos-ii/> | cidadania | brasil, direitos-humanos, lula, presidiarios, presidios |
| 1907 | post | 2010-03-13 | Para ler e pensar | para-ler-e-pensar | <https://profmatheus.com/2010/03/13/para-ler-e-pensar/> | cidadania, democracia, eleicoes-2010, imoralidade, participacao-politica, politica | alckmin, brasil, brizola, ciencia-politica, collor, cristovam-buarque, dilma, dilma-rousseff, entrevista, estadao, fernando-henrique-cardoso, fhc, folha, folha-de-s-paulo, folha-de-sao-paulo, geraldo-alckmin, getulio-vargas, globo, jango, joao-goulart, jornais, jornal-nacional, jose-serra, leonel-brizola, lula, marina, marina-silva, midia, mst, o-estado-de-sao-paulo, palacio-do-planalto, paulo-francis, paulo-henrique-amorim, pcc, psdb, pt, rede-globo, revista-veja, rio-de-janeiro, sao-paulo, serra, thomas-jefferson, vargas, veja |
| 1914 | post | 2010-03-13 | Brasil pós-Lula é tema de debate em Berlim | brasil-pos-lula-e-tema-de-debate-em-berlim | <https://profmatheus.com/2010/03/13/brasil-pos-lula-e-tema-de-debate-em-berlim/> | cultura, economia, participacao-politica, politica, politica-externa, relacoes-internacionais | alemanha, amazonia, berlim, brasil, ciencia-politica, cientista-politico, comercio, cooperacao, dem, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, estados-unidos, eua, europa, floresta-amazonica, fundacao-konrad-adenauer, historia, jose-serra, lula, parlamento, pt, serra, uniao-europeia |
| 1918 | post | 2010-03-16 | Mensalão do DEM - Saída conveniente | mensalao-do-dem-saida-conveniente | <https://profmatheus.com/2010/03/16/mensalao-do-dem-saida-conveniente/> | corrupcao, democracia, politica | arruda, camara-legislativa-do-distrito-federal, cldf, dem, df, distrito-federal, gdf, governo-do-distrito-federal, ideologia, jose-roberto-arruda, justica-eleitoral, mensalao, partidos-politicos, stf, stj, superior-tribunal-de-justica, supremo-tribunal-federal, tjdf, tjdft, tribunal-de-justica-do-distrito-federal |
| 1921 | post | 2010-03-16 | Juros e política | juros-e-politica | <https://profmatheus.com/2010/03/16/juros-e-politica/> | economia, politica | banco-central, bc, bradesco, campanha-eleitoral, copom, eleicao-presidencial, eleicoes, eleicoes-2010, eleitorado, guido-mantega, henrique-meirelles, inflacao, itau-unibanco, juros, lula, mantega, politica-brasileira |
| 1924 | post | 2010-03-17 | Marina, boa surpresa | marina-boa-surpresa | <https://profmatheus.com/2010/03/17/marina-boa-surpresa/> | democracia, participacao-politica, patrimonialismo, politica | banco-central, dilma, dilma-rousseff, direita, eleicao-presidencial, eleicoes, eleicoes-2010, esquerda, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, lula, marina, marina-silva, marketing-eleitoral, meio-ambiente, personalismo, petistas, psdb, pt, serra, tucanos |
| 1928 | post | 2010-03-17 | As "informações" da mídia | as-informacoes-da-midia | <https://profmatheus.com/2010/03/17/as-informacoes-da-midia/> | cidadania, participacao-politica, politica | camara-legislativa-do-distrito-federal, cldf, constituicao, df, dilma, dilma-rousseff, distrito-federal, eleicoes, jose-serra, manipulacao, midia, pesquisas-eleitorais, serra |
| 1931 | post | 2010-03-18 | Influência da política | influencia-da-politica | <https://profmatheus.com/2010/03/18/influencia-da-politica/> | politica, politica-externa | aeronautica, eua, fab, forca-aerea-brasileira, franca, oposicao, suecia |
| 1935 | post | 2010-03-19 | Nobre preocupação com os pobres (?) | nobre-preocupacao-com-os-pobres | <https://profmatheus.com/2010/03/19/nobre-preocupacao-com-os-pobres/> | democracia, imoralidade, patrimonialismo, politica | bolsa-familia, campanha-eleitoral, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, eleitorado, estado, jose-serra, liberalismo, personalismo, politica-brasileira, psdb, pt, renda-cidada, serra |
| 1937 | post | 2010-03-23 | Sobre os planos de Obama | sobre-os-planos-de-obama | <https://profmatheus.com/2010/03/23/sobre-os-planos-de-obama/> | democracia, direitos-humanos, federalismo | barack-obama, estados-unidos, etica, eua, federacao, liberalismo, moral, moralidade, obama, pacto-federativo, reforma-do-estado, saude, socialismo |
| 1939 | post | 2010-03-23 | Desilusão política (com comentários ao final) | desilusao-politica-com-comentarios-ao-final | <https://profmatheus.com/2010/03/23/desilusao-politica-com-comentarios-ao-final/> | cidadania, cultura, democracia, historia, politica | brasil, camara-dos-deputados, campanha-eleitoral, congresso-nacional, dem, desilusao, desilusao-politica, eleicoes, eleicoes-2010, estado, executivo, financiamento-publico, instituicoes-politicas, jeitinho, jogo-politico, legislativo, palacio-do-planalto, parlamentar, parlamentarismo, partidos-politicos, pmdb, poder-executivo, poder-legislativo, politica-brasileira, pps, presidencialismo, psb, pt, reforma-do-estado, reforma-politica, representacao, senado-federal, sistema-eleitoral, sistema-partidario |
| 1942 | post | 2010-03-24 | Adeus, Arruda! (Comentário ao final) | adeus-arruda-comentario-ao-final | <https://profmatheus.com/2010/03/24/adeus-arruda-comentario-ao-final/> | cultura, democracia, participacao-politica, politica | arruda, brasilia, dem, df, distrito-federal, jose-roberto-arruda, ministerio-publico, ministerio-publico-eleitoral, procuradoria-geral-da-republica, stj, superior-tribunal-de-justica, tribunal-regional-eleitoral |
| 1945 | post | 2010-03-25 | Complexo de Haiti | complexo-de-haiti | <https://profmatheus.com/2010/03/25/complexo-de-haiti/> | imoralidade, politica | brasil, chile, governo, governo-brasileiro, governo-federal, haiti, infraestrutura, jose-serra, lula, preparacao, psdb, pt, rio-de-janeiro, rj, sao-paulo, serra, sp, terremoto |
| 1947 | post | 2010-03-26 | Calendário histórico | calendario-historico | <https://profmatheus.com/2010/03/26/calendario-historico/> | historia, politica, religiao | 1871, alemanha, anarquismo, comuna-de-paris, ditadura, eleicoes, esquerda, estado, franca, igreja, joseph-proudhon, paris, proletariado, proudhon, prussia, socialismo, versalhes |
| 1950 | post | 2010-03-29 | G8 confronta-se com perda de poder para o G20 | g8-confronta-se-com-perda-de-poder-para-o-g20 | <https://profmatheus.com/2010/03/29/g8-confronta-se-com-perda-de-poder-para-o-g20/> | democracia, economia, politica, relacoes-internacionais | afeganistao, alemanha, armas-nucleares, australia, brasil, canada, china, desarmamento, estados-unidos, eua, franca, g20, g8, haiti, india, italia, japao, londres, mudanca-climatica, onu, organizacao-das-nacoes-unidas, paquistao, reino-unido, russia, terrorismo, toronto |
| 1954 | post | 2010-03-30 | Atentados em Moscou -- com comentários | atentados-em-moscou-com-comentarios | <https://profmatheus.com/2010/03/30/atentados-em-moscou-com-comentarios/> | cidadania, historia, politica, relacoes-internacionais | angela-merkel, barack-obama, caucaso, chechenia, chechenos, controle-da-informacao, dmitrii-medvedev, estados-unidos, eua, fsb, governo, imperio-russo, informacao, ivan-o-terrivel, kgb, kremlin, maquiavel, medvedev, merkel, metro, moscou, nova-york, obama, putin, russia, sao-petersburgo, separatismo, separatistas, terrorismo, turquia, vladimir-putin, washington |
| 1956 | post | 2010-03-31 | Mais notícias de Moscou | mais-noticias-de-moscou | <https://profmatheus.com/2010/03/31/mais-noticias-de-moscou/> | autoritarismo, corrupcao, cultura, historia, politica | caucaso, caucaso-do-norte, chechenia, daguestao, dmitrii-medvedev, federacao-da-russia, inguchetia, islamismo, kremlin, medvedev, metro, moscou, muculmanos, ossetia-do-sul, paz, putin, russia, terrorismo, vladimir-putin |
| 1959 | post | 2010-04-05 | Por que estudar Ciência Política e Teoria Geral do Estado? | por-que-estudar-ciencia-politica-e-teoria-geral-do-estado | <https://profmatheus.com/2010/04/05/por-que-estudar-ciencia-politica-e-teoria-geral-do-estado/> | cidadania, cultura, democracia, historia, politica | advogado, ciencia-politica, congresso-nacional, constituicao, direito, eleicoes, estado, estado-democratico, estado-democratico-de-direito, idade-media, juiz, justica, poder-legislativo, sociedade, sociedade-civil, sufragio, sufragio-eleitoral, teoria-geral-do-estado |
| 1962 | post | 2010-04-06 | Voto obrigatório ou facultativo? | voto-obrigatorio-ou-facultativo | <https://profmatheus.com/2010/04/06/voto-obrigatorio-ou-facultativo/> | cidadania, cultura, democracia, participacao-politica, politica | brasil, estados-unidos, eua, politica-brasileira, voto-facultativo, voto-obrigatorio, votos |
| 1964 | post | 2010-04-07 | Projeto "Ficha Limpa" | projeto-ficha-limpa | <https://profmatheus.com/2010/04/07/projeto-ficha-limpa/> | cidadania, corrupcao, democracia, politica | camara-dos-deputados, ccj, comissao-de-constituicao-e-justica, dem, ficha-limpa, michel-temer, movimento-de-combate-a-corrupcao-eleitoral, phs, pmdb, pp, pps, psdb, psol, pt, pv, stj, superior-tribunal-de-justica, temer |
| 1966 | post | 2010-04-09 | Questões centro-asiáticas | questoes-centro-asiaticas | <https://profmatheus.com/2010/04/09/questoes-centro-asiaticas/> | democracia, politica | asia, golpe-de-estado, quirguistao |
| 1967 | post | 2010-04-12 | Arruda livre | arruda-livre | <https://profmatheus.com/2010/04/12/arruda-livre/> | cidadania, corrupcao, imoralidade, participacao-politica, politica | arruda, df, distrito-federal, jose-roberto-arruda, stj, superior-tribunal-de-justica |
| 1968 | post | 2010-04-13 | Questões nucleares (com comentário) | questoes-nucleares-com-comentario | <https://profmatheus.com/2010/04/13/questoes-nucleares-com-comentario/> | democracia, relacoes-internacionais | barack-obama, bomba-nuclear, casa-branca, estados-unidos, eua, material-nuclear, obama, ucrania, uniao-sovietica, uranio, urss, viktor-yanukovich, washington, yanukovich |
| 1970 | post | 2010-04-16 | Sobre Obama | sobre-obama | <https://profmatheus.com/2010/04/16/sobre-obama/> | politica, relacoes-internacionais | barack-obama, china, economia, emergentes, estados-unidos, eua, obama, russia |
| 1971 | post | 2010-04-16 | Aproximação russo-polonesa (comentário ao final) | aproximacao-russo-polonesa-comentario-ao-final | <https://profmatheus.com/2010/04/16/aproximacao-russo-polonesa-comentario-ao-final/> | cultura, democracia, economia, politica, relacoes-internacionais | aproximacao, baltico, berlim, cientista-politico, energia, europa, federacao-da-russia, gasoduto, georgia, kaczynski, katyn, lech-kaczynski, leste-europeu, moscou, otan, polonia, putin, reconciliacao, russia, segunda-guerra-mundial, stalin, stalinismo, ucrania, uniao-europeia, varsovia, vladimir-putin |
| 1974 | post | 2010-04-22 | Sobre arsenal nuclear | sobre-arsenal-nuclear | <https://profmatheus.com/2010/04/22/sobre-arsenal-nuclear/> | democracia, politica-externa | armas-nucleares, coreia-do-norte, desarmamento, economia, gordon-brown, ira, reino-unido |
| 1976 | post | 2010-04-23 | Bloqueio de bens -- justiça sendo feita? | bloqueio-de-bens-justica-sendo-feita | <https://profmatheus.com/2010/04/23/bloqueio-de-bens-justica-sendo-feita/> | cidadania, corrupcao, imoralidade, politica | arruda, camara-legislativa-do-distrito-federal, cldf, dem, jose-roberto-arruda, justica, leonardo-prudente, ministerio-publico, propina, stj, superior-tribunal-de-justica, tjdf, tjdft, tre-df, tribunal-de-justica-do-distrito-federal |
| 1978 | post | 2010-04-23 | Insistência benéfica (?) | insistencia-benefica | <https://profmatheus.com/2010/04/23/insistencia-benefica/> | democracia, participacao-politica, politica | campanha-eleitoral, ciro-gomes, eleicao-presidencial, eleicoes, eleicoes-2010, lula, presidencia, psb |
| 1981 | post | 2010-04-28 | Gaveta parlamentar | gaveta-parlamentar | <https://profmatheus.com/2010/04/28/gaveta-parlamentar/> | cidadania, corrupcao, cultura, democracia, imoralidade, politica | aldo-arantes, camara-dos-deputados, congresso-nacional, constituicao, fernando-henrique-cardoso, fhc, jair-bolsonaro, pcdob, pl, pp, pps, projeto-de-lei, psb, psc, psdb, psdc, pt, senado-federal, stf, supremo-tribunal-federal |
| 1983 | post | 2010-04-29 | Supremacia do Executivo | supremacia-do-executivo | <https://profmatheus.com/2010/04/29/supremacia-do-executivo/> | democracia, politica | camara-dos-deputados, congresso-nacional, departamento-intersindical-de-assessoria-parlamentar, diap, executivo, parlamentar, poder-executivo, producao-legislativa, senado-federal, universidade-de-sao-paulo, usp |
| 1987 | post | 2010-05-03 | Contribuição ao anedotário eleitoral | contribuicao-ao-anedotario-eleitoral | <https://profmatheus.com/2010/05/03/contribuicao-ao-anedotario-eleitoral/> | eleicoes-2010, historia, politica | aecio, aecio-neves, dilma, dilma-rousseff, jose-serra, lula, presidencia, senado-federal, serra |
| 1990 | post | 2010-05-06 | Sobre o (fraco) sistema partidário brasileiro | sobre-o-fraco-sistema-partidario-brasileiro | <https://profmatheus.com/2010/05/06/sobre-o-fraco-sistema-partidario-brasileiro/> | economia, imoralidade, politica | brasil, camara-dos-deputados, candido-vaccarezza, disciplina-partidaria, executivo, fernando-henrique-cardoso, fhc, governo, lula, poder-executivo, politica-brasileira, previdencia-social, pt, senado-federal, sistema-partidario, vaccarezza |
| 1992 | post | 2010-05-07 | Explicações sobre o projeto "Ficha Limpa" | explicacoes-sobre-o-projeto-ficha-limpa | <https://profmatheus.com/2010/05/07/explicacoes-sobre-o-projeto-ficha-limpa/> | cidadania, corrupcao, democracia, eleicoes-2010, imoralidade, politica | camara-dos-deputados, congresso-nacional, cristovam-buarque, dem, ficha-limpa, jader-barbalho, joaquim-roriz, justica-eleitoral, luiza-erundina, maluf, ministerio-publico, paulo-maluf, pdt, pmdb, pp, psb, psc, pt, ptb, roriz, stf, stj, superior-tribunal-de-justica, supremo-tribunal-federal |
| 2000 | post | 2010-05-26 | Crise na Europa | crise-na-europa | <https://profmatheus.com/2010/05/26/crise-na-europa/> | economia, relacoes-internacionais | angela-merkel, barack-obama, berlim, china, estados-unidos, eua, europa, grecia, londres, madri, merkel, nicolas-sarkozy, obama, roma, sarkozy, ue, uniao-europeia, uniao-sovietica, washington |
| 2003 | post | 2010-06-01 | Aumento para o funcionalismo público em ano eleitoral | aumento-para-o-funcionalismo-publico-em-ano-eleitoral | <https://profmatheus.com/2010/06/01/aumento-para-o-funcionalismo-publico-em-ano-eleitoral/> | economia, eleicoes-2010, imoralidade, politica | assembleia-legislativa, camara-dos-deputados, congresso-nacional, constituicao, executivo, judiciario, legislativo, oab, ordem-dos-advogados-do-brasil, palacio-do-planalto, poder-executivo, poder-judiciario, poder-legislativo, presidencia, senado-federal, tribunal-de-justica |
| 2006 | post | 2010-06-02 | Da manipulação eleitoreira | da-manipulacao-eleitoreira | <https://profmatheus.com/2010/06/02/da-manipulacao-eleitoreira/> | economia, imoralidade, politica | camara-dos-deputados, comissao-de-constituicao-e-justica, congresso-nacional, dem, demagogia, eleicoes, eleicoes-2010, executivo, judiciario, legislativo, manipulacao, michel-temer, ministerio-publico, palacio-do-planalto, pmdb, poder-executivo, poder-judiciario, poder-legislativo, presidencia, psdb, pt, ptb, senado-federal, tcu, temer, tribunal-de-contas-da-uniao, tribunal-superior-eleitoral, tse, usp |
| 2009 | post | 2010-06-03 | Mais manipulação eleitoreira | mais-manipulacao-eleitoreira | <https://profmatheus.com/2010/06/03/mais-manipulacao-eleitoreira/> | economia, imoralidade, politica | camara-dos-deputados, comissao-de-constituicao-e-justica, dem, demagogia, eleicoes, eleicoes-2010, executivo, judiciario, legislativo, lula, medida-provisoria, pmdb, poder-executivo, poder-judiciario, poder-legislativo, pr, presidencia, psdb, receita-federal, senado-federal |
| 2012 | post | 2010-06-08 | O poder econômico e baixa qualidade política em Brasília | o-poder-economico-e-baixa-qualidade-politica-em-brasilia | <https://profmatheus.com/2010/06/08/o-poder-economico-e-baixa-qualidade-politica-em-brasilia/> | cidadania, corrupcao, cultura, democracia, historia, imoralidade, participacao-politica, politica | brasilia, camara-legislativa-do-distrito-federal, campanha-eleitoral, ciencia-politica, distrito-federal, ditadura, eleicoes, partidos-politicos, politica-brasileira, qualidade-politica, teoria-politica |
| 2014 | post | 2010-06-10 | Lembrando e aprendendo sobre política | lembrando-e-aprendendo-sobre-politica | <https://profmatheus.com/2010/06/10/lembrando-e-aprendendo-sobre-politica/> | cidadania, historia, politica | collor, fernando-collor, videos |
| 2017 | post | 2010-06-11 | A busca da felicidade | a-busca-da-felicidade | <https://profmatheus.com/2010/06/11/a-busca-da-felicidade/> | cidadania, cultura, democracia, participacao-politica, politica | camara-dos-deputados, congresso-nacional, constituicao, cristovam-buarque, igreja, manoela-davila, parlamentar, partidos-politicos, senado-federal |
| 2022 | post | 2010-07-04 | A politização da análise econômica | a-politizacao-da-analise-economica | <https://profmatheus.com/2010/07/04/a-politizacao-da-analise-economica/> | cidadania, democracia, politica | dilma, dilma-rousseff, economia, eleicao-presidencial, eleicoes, eleicoes-2010, folha, folha-de-s-paulo, folha-de-sao-paulo, pac |
| 2024 | post | 2010-07-05 | Ingresso na UE deixa de ser prioridade política da Turquia | ingresso-na-ue-deixa-de-ser-prioridade-politica-da-turquia | <https://profmatheus.com/2010/07/05/ingresso-na-ue-deixa-de-ser-prioridade-politica-da-turquia/> | cultura, democracia, politica, politica-externa, relacoes-internacionais | alemanha, europa, franca, turquia, ue, uniao-europeia |
| 2028 | post | 2010-07-08 | Cócegas no bolso | cocegas-no-bolso | <https://profmatheus.com/2010/07/08/cocegas-no-bolso/> | democracia, eleicoes-2010, midia, politica | dilma, dilma-rousseff, lula, pmdb, propaganda-eleitoral, pt, tribunal-superior-eleitoral, tse |
| 2031 | post | 2010-07-09 | Quinze anos depois do massacre de Srebrenica, muitas questões permanecem em aberto | quinze-anos-depois-do-massacre-de-srebrenica-muitas-questoes-permanecem-em-aberto | <https://profmatheus.com/2010/07/09/quinze-anos-depois-do-massacre-de-srebrenica-muitas-questoes-permanecem-em-aberto/> | cultura, democracia, direitos-humanos, historia, relacoes-internacionais | bosnia-herzegovina, camboja, canada, estados-unidos, eua, europa, genocidio, iugoslavia, muculmanos, nova-zelandia, onu, organizacao-das-nacoes-unidas, ruanda, segunda-guerra-mundial, srebrenica, tribunal-penal-internacional |
| 2034 | post | 2010-07-23 | Internet e política | internet-e-politica | <https://profmatheus.com/2010/07/23/internet-e-politica/> | cidadania, cultura, democracia, direitos-humanos, participacao-politica, politica | china, constituicao, cruz-vermelha, estado, facebook, gra-bretanha, igreja, igreja-catolica, internet, paquistao, redes-sociais, reino-unido, representacao |
| 2037 | post | 2010-07-26 | Sobre transferência de votos | sobre-transferencia-de-votos | <https://profmatheus.com/2010/07/26/sobre-transferencia-de-votos/> | democracia, politica | campanha-eleitoral, datafolha, eleicoes, eleicoes-2010, lula, pesquisas-eleitorais, votos |
| 2042 | post | 2010-07-27 | Excesso de impostos | excesso-de-impostos | <https://profmatheus.com/2010/07/27/excesso-de-impostos/> | economia, imoralidade, politica | carga-tributaria, impostos |
| 2045 | post | 2010-07-28 | Manipulação midiática das eleições | manipulacao-midiatica-das-eleicoes | <https://profmatheus.com/2010/07/28/manipulacao-midiatica-das-eleicoes/> | politica | banco-central, campanha-eleitoral, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, fmi, fundo-monetario-internacional, jose-serra, lula, marketing-eleitoral, presidencia, psdb, pt, serra, tcu, tribunal-de-contas-da-uniao |
| 2048 | post | 2010-07-30 | "Segurança" x liberdade de informação | seguranca-x-liberdade-de-informacao | <https://profmatheus.com/2010/07/30/seguranca-x-liberdade-de-informacao/> | imoralidade, politica, politica-externa, relacoes-internacionais | afeganistao, alemanha, barack-obama, cabul, casa-branca, estados-unidos, eua, obama, paquistao, pentagono, washington |
| 2051 | post | 2010-08-02 | Internet e política (2) | internet-e-politica-2 | <https://profmatheus.com/2010/08/02/internet-e-politica-2/> | cultura, democracia, participacao-politica, politica | barack-obama, campanha-eleitoral, eleicao-presidencial, eleicoes, eleicoes-2010, internet, jose-serra, justica-eleitoral, obama, propaganda-eleitoral, psdb, pt, serra, terrorismo-eleitoral, tribunal-superior-eleitoral, tse |
| 2055 | post | 2010-08-03 | Israel sendo investigado | israel-sendo-investigado | <https://profmatheus.com/2010/08/03/israel-sendo-investigado/> | democracia, direitos-humanos, relacoes-internacionais | faixa-de-gaza, israel, onu, organizacao-das-nacoes-unidas, turquia |
| 2059 | post | 2010-08-04 | Sobre Joaquim Roriz | sobre-joaquim-roriz | <https://profmatheus.com/2010/08/04/sobre-joaquim-roriz/> | cidadania, corrupcao, democracia, eleicoes-2010, imoralidade, participacao-politica, politica | conselho-de-etica, df, distrito-federal, ficha-limpa, gdf, governo-do-distrito-federal, joaquim-roriz, noblat, psc, psol, pv, roriz, senado-federal, stf, supremo-tribunal-federal, tre-df, tribunal-regional-eleitoral, tribunal-superior-eleitoral, tse |
| 2061 | post | 2010-08-05 | Debate entre presidenciáveis | debate-entre-presidenciaveis | <https://profmatheus.com/2010/08/05/debate-entre-presidenciaveis/> | democracia, midia, participacao-politica, politica | campanha-eleitoral, debate, eleicao-presidencial, eleicoes, eleicoes-2010, presidencia |
| 2063 | post | 2010-08-18 | "Voto consciente" | voto-consciente | <https://profmatheus.com/2010/08/18/voto-consciente/> | cultura, democracia, eleicoes-2010, participacao-politica, politica | brasil, camara-dos-deputados, cidadania, congresso-nacional, eleicoes, executivo, jose-sarney, legislativo, poder-executivo, poder-legislativo, sarney, senado-federal, tribunal-superior-eleitoral, tse |
| 2067 | post | 2010-08-18 | Para descontrair | para-descontrair | <https://profmatheus.com/2010/08/18/para-descontrair/> | eleicoes-2010, midia | jose-serra, propaganda-eleitoral, serra |
| 2069 | post | 2010-08-19 | Vai faltar cadeia | vai-faltar-cadeia | <https://profmatheus.com/2010/08/19/vai-faltar-cadeia/> | cidadania, democracia, participacao-politica | codigo-eleitoral, direito, direito-eleitoral, direito-penal, direito-penal-eleitoral, internet, justica-eleitoral, processo-penal-eleitoral, stf, supremo-tribunal-federal |
| 2072 | post | 2010-08-20 | Como funciona o Congresso Nacional | como-funciona-o-congresso-nacional | <https://profmatheus.com/2010/08/20/como-funciona-o-congresso-nacional/> | cidadania, cultura, participacao-politica, politica | camara-dos-deputados, congresso-nacional, legislativo, poder-legislativo, senado-federal, stf, supremo-tribunal-federal |
| 2076 | post | 2010-08-20 | Calendário histórico | calendario-historico-2 | <https://profmatheus.com/2010/08/20/calendario-historico-2/> | cultura, historia, politica, politica-externa | alemanha, estados-unidos, eua, exercito-vermelho, lenin, mexico, russia, siberia, stalin, trotski, ucrania, uniao-sovietica, urss |
| 2079 | post | 2010-08-21 | Dilma cresce, Serra cai | dilma-cresce-serra-cai | <https://profmatheus.com/2010/08/21/dilma-cresce-serra-cai/> | politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, ibope, jose-serra, pesquisas-eleitorais, serra |
| 2085 | post | 2010-08-21 | Dilma sobe, Serra desce | dilma-sobe-serra-desce-2 | <https://profmatheus.com/2010/08/21/dilma-sobe-serra-desce-2/> | eleicoes-2010, politica | datafolha, dilma, dilma-rousseff, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, marina, marina-silva, psdb, pt, pv, serra |
| 2088 | post | 2010-08-23 | Consumada a queda | consumada-a-queda | <https://profmatheus.com/2010/08/23/consumada-a-queda/> | democracia, midia, participacao-politica, politica | campanha-eleitoral, datafolha, dem, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, eleitorado, fernando-henrique-cardoso, fhc, jose-serra, lula, marketing-eleitoral, pesquisas-eleitorais, propaganda-eleitoral, psdb, pt, serra |
| 2090 | post | 2010-08-26 | Deu no Correio Braziliense | deu-no-correio-braziliense | <https://profmatheus.com/2010/08/26/deu-no-correio-braziliense/> | politica | datafolha, dilma, dilma-rousseff, eleicoes, eleicoes-2010, eleitorado, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, marketing-eleitoral, midia, pesquisas-eleitorais, propaganda-eleitoral, serra |
| 2092 | post | 2010-08-26 | Eleição sem política | eleicao-sem-politica | <https://profmatheus.com/2010/08/26/eleicao-sem-politica/> | participacao-politica, politica | congresso-nacional, debate, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, fernando-henrique-cardoso, fhc, lula |
| 2094 | post | 2010-08-27 | "Partilha do pão" já mobiliza até siglas que não apoiam PT | partilha-do-pao-ja-mobiliza-ate-siglas-que-nao-apoiam-pt | <https://profmatheus.com/2010/08/27/partilha-do-pao-ja-mobiliza-ate-siglas-que-nao-apoiam-pt/> | eleicoes-2010, politica | camara-dos-deputados, congresso-nacional, dilma, dilma-rousseff, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, pdt, pmdb, pp, pr, psb, psc, psdb, pt, ptb, serra |
| 2099 | post | 2010-08-30 | 'O Brasil já tem um presidente', diz Montenegro, do Ibope | o-brasil-ja-tem-um-presidente-diz-montenegro-do-ibope | <https://profmatheus.com/2010/08/30/o-brasil-ja-tem-um-presidente-diz-montenegro-do-ibope/> | democracia, midia, participacao-politica, politica | aecio, aecio-neves, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, getulio-vargas, ibope, jose-serra, juscelino, juscelino-kubitschek, lula, marina, marina-silva, minas-gerais, partidos-politicos, psdb, pt, sao-paulo, serra, vargas |
| 2104 | post | 2010-09-01 | Campanhas: Dilma arrecada 70% a mais que Serra | campanhas-dilma-arrecada-70-a-mais-que-serra | <https://profmatheus.com/2010/09/01/campanhas-dilma-arrecada-70-a-mais-que-serra/> | economia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, justica-eleitoral, marina, marina-silva, psdb, pt, pv, serra, tribunal-superior-eleitoral, tse |
| 2108 | post | 2010-09-01 | Deu no Correio Braziliense | deu-no-correio-braziliense-2 | <https://profmatheus.com/2010/09/01/deu-no-correio-braziliense-2/> | cidadania, cultura, democracia, eleicoes-2010, midia, participacao-politica, politica, representacao-politica | campanha-eleitoral, congresso-nacional, eleitorado, estados-unidos, eua, judiciario, legislacao, palacio-do-planalto, partidos-politicos, poder-judiciario, presidencia, propaganda-eleitoral, representacao, sistema-eleitoral, sistema-partidario, sistema-politico |
| 2112 | post | 2010-09-02 | Presidenciáveis se reúnem na Católica de Brasília | presidenciaveis-se-reunem-na-catolica-de-brasilia | <https://profmatheus.com/2010/09/02/presidenciaveis-se-reunem-na-catolica-de-brasilia/> | cidadania, democracia, participacao-politica, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, marina, marina-silva, plinio, presidencia, psdb, psol, pt, pv, serra, ucb, universidade-catolica-de-brasilia |
| 2115 | post | 2010-09-02 | Agnelo passa Roriz -- 40% a 34% | agnelo-passa-roriz-40-a-34 | <https://profmatheus.com/2010/09/02/agnelo-passa-roriz-40-a-34/> | eleicoes-2010, politica | agnelo-queiroz, cristovam-buarque, df, dilma, dilma-rousseff, distrito-federal, governo-do-distrito-federal, joaquim-roriz, jose-serra, marina, marina-silva, psdb, pt, pv, roriz, serra |
| 2118 | post | 2010-09-03 | Entrevista com... Tiririca | entrevista-com-tiririca | <https://profmatheus.com/2010/09/03/entrevista-com-tiririca/> | politica | eleicoes, eleicoes-2010, representacao, vergonha |
| 2121 | post | 2010-09-03 | Pesquisa da PUC: "a Veja e o anti-jornalismo" | pesquisa-da-puc-a-veja-e-o-anti-jornalismo | <https://profmatheus.com/2010/09/03/pesquisa-da-puc-a-veja-e-o-anti-jornalismo/> | cultura, democracia, politica | fernando-henrique-cardoso, fhc, lula, midia, o-estado-de-s-paulo, psdb, pt, revista-veja, veja |
| 2124 | post | 2010-09-08 | Ficha limpa chega ao Supremo Tribunal Federal | ficha-limpa-chega-ao-supremo-tribunal-federal | <https://profmatheus.com/2010/09/08/ficha-limpa-chega-ao-supremo-tribunal-federal/> | democracia, politica | eleicoes, eleicoes-2010, ficha-limpa, joaquim-roriz, roriz, stf, supremo-tribunal-federal, tribunal-superior-eleitoral, tse |
| 2127 | post | 2010-09-08 | Tentativa de manipulação eleitoral da mídia | tentativa-de-manipulacao-eleitoral-da-midia | <https://profmatheus.com/2010/09/08/tentativa-de-manipulacao-eleitoral-da-midia/> | corrupcao, democracia, midia, politica | alckmin, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, geraldo-alckmin, jose-serra, lula, marina, marina-silva, mensalao, pmdb, psdb, pt, pv, serra, stf, supremo-tribunal-federal |
| 2131 | post | 2010-09-09 | A exploração política do caso é exagerada | a-exploracao-politica-do-caso-e-exagerada | <https://profmatheus.com/2010/09/09/a-exploracao-politica-do-caso-e-exagerada/> | midia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, folha, folha-de-s-paulo, folha-de-sao-paulo, jose-serra, serra |
| 2135 | post | 2010-09-09 | O fato novo | o-fato-novo | <https://profmatheus.com/2010/09/09/o-fato-novo/> | corrupcao, democracia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, escandalo, jose-serra, manipulacao, midia, psdb, pt, receita-federal, serra |
| 2138 | post | 2010-09-10 | http://www.economist.com/node/16996919 | httpwww-economist-comnode16996919 | <https://profmatheus.com/2010/09/10/httpwww-economist-comnode16996919/> | eleicoes-2010 | dilma-rousseff |
| 2140 | post | 2010-09-10 | Ritmo normal | ritmo-normal | <https://profmatheus.com/2010/09/10/ritmo-normal/> | corrupcao, politica | eleicoes, eleicoes-2010, escandalo, policia-federal, receita-federal |
| 2145 | post | 2010-09-10 | Essa mania de lei | essa-mania-de-lei | <https://profmatheus.com/2010/09/10/essa-mania-de-lei/> | cidadania, corrupcao, eleicoes-2010, politica | o-estado-de-s-paulo, o-estado-de-sao-paulo, pesquisas-eleitorais, psdb, pt |
| 2149 | post | 2010-09-13 | Mudanças no Código Eleitoral | mudancas-no-codigo-eleitoral | <https://profmatheus.com/2010/09/13/mudancas-no-codigo-eleitoral/> | cultura, democracia, participacao-politica, politica, representacao-politica | codigo-eleitoral, constituicao, justica-eleitoral, ministerio-publico, senado-federal, tre, tribunal-superior-eleitoral, tse |
| 2151 | post | 2010-09-15 | Inversão de valores | inversao-de-valores | <https://profmatheus.com/2010/09/15/inversao-de-valores/> | corrupcao, democracia, politica | eleicao-presidencial, eleicoes, eleicoes-2010 |
| 2157 | post | 2010-09-15 | Fatos e versões | fatos-e-versoes-2 | <https://profmatheus.com/2010/09/15/fatos-e-versoes-2/> | participacao-politica, politica, representacao-politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, lula, serra, vox-populi |
| 2160 | post | 2010-09-20 | ANJ e OAB condenam ataque de Lula à imprensa | anj-e-oab-condenam-ataque-de-lula-a-imprensa | <https://profmatheus.com/2010/09/20/anj-e-oab-condenam-ataque-de-lula-a-imprensa/> | democracia, eleicoes-2010, politica | anj, associacao-nacional-dos-jornais, dilma, dilma-rousseff, estado-democratico, imprensa, jornais, jornalismo, lula, midia, oab, opiniao-publica, ordem-dos-advogados-do-brasil |
| 2163 | post | 2010-09-20 | Só 16% dos eleitores ligam quebra de sigilo à campanha | so-16-dos-eleitores-ligam-quebra-de-sigilo-a-campanha | <https://profmatheus.com/2010/09/20/so-16-dos-eleitores-ligam-quebra-de-sigilo-a-campanha/> | corrupcao, democracia, politica | campanha-eleitoral, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, eleitorado, escandalo, ibope, jose-serra, marina, marina-silva, midia, pesquisas-eleitorais, psdb, pt, pv, receita-federal, serra |
| 2166 | post | 2010-09-20 | Distinção necessária | distincao-necessaria | <https://profmatheus.com/2010/09/20/distincao-necessaria/> | democracia, politica | brasil, casa-civil, cristovam-buarque, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, escandalo, estado, estado-democratico, governo, heloisa-helena, justica-eleitoral, lula, marina-silva, politicagem, psdb, pt |
| 2168 | post | 2010-09-21 | Procuradoria dá parecer contra candidatura de Roriz | procuradoria-da-parecer-contra-candidatura-de-roriz | <https://profmatheus.com/2010/09/21/procuradoria-da-parecer-contra-candidatura-de-roriz/> | cidadania, democracia, eleicoes-2010, politica | df, ficha-limpa, governo-do-distrito-federal, joaquim-roriz, psc, roriz, stf, supremo-tribunal-federal, tre-df, tribunal-regional-eleitoral, tribunal-superior-eleitoral, tse |
| 2170 | post | 2010-09-22 | STF julga se Lei da Ficha Limpa vale para outubro | stf-julga-se-lei-da-ficha-limpa-vale-para-outubro | <https://profmatheus.com/2010/09/22/stf-julga-se-lei-da-ficha-limpa-vale-para-outubro/> | cidadania, corrupcao, democracia, participacao-politica, politica, representacao-politica | congresso-nacional, eleicoes, eleicoes-2010, etica, ficha-limpa, gdf, governo-do-distrito-federal, joaquim-roriz, lula, roriz, stf, supremo-tribunal-federal, tre-df, tribunal-regional-eleitoral, tribunal-superior-eleitoral, tse |
| 2172 | post | 2010-09-22 | Velhos preconceitos | velhos-preconceitos | <https://profmatheus.com/2010/09/22/velhos-preconceitos/> | eleicoes-2010, politica | bolsa-familia, charges, dilma-rousseff, lula |
| 2175 | post | 2010-09-23 | Marina é a maior beneficiária de crise | marina-e-a-maior-beneficiaria-de-crise | <https://profmatheus.com/2010/09/23/marina-e-a-maior-beneficiaria-de-crise/> | participacao-politica, politica | crise, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, marina, marina-silva, psdb, pt, pv, serra |
| 2177 | post | 2010-09-23 | Pesquisa eleitoral do Datafolha | pesquisa-eleitoral-do-datafolha | <https://profmatheus.com/2010/09/23/pesquisa-eleitoral-do-datafolha/> | democracia, participacao-politica, politica, representacao-politica | datafolha, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, folha-de-s-paulo, jose-serra, marina, marina-silva, pesquisas-eleitorais, psdb, pt, pv, serra |
| 2187 | post | 2010-09-25 | Tiririca, o candidato que não lê | tiririca-o-candidato-que-nao-le | <https://profmatheus.com/2010/09/25/tiririca-o-candidato-que-nao-le/> | cidadania, participacao-politica, politica, representacao-politica | eleicoes, eleicoes-2010, tiririca |
| 2192 | post | 2010-09-26 | A jornal, Fernando Henrique Cardoso diz que oposição 'errou ao mistificar Lula' | a-jornal-fernando-henrique-cardoso-diz-que-oposicao-errou-ao-mistificar-lula | <https://profmatheus.com/2010/09/26/a-jornal-fernando-henrique-cardoso-diz-que-oposicao-errou-ao-mistificar-lula/> | cultura, democracia, economia, eleicoes-2010, historia, midia, politica | dilma, dilma-rousseff, fernando-henrique-cardoso, fhc, lula |
| 2195 | post | 2010-09-27 | O corpo de Lula e o pacto social | o-corpo-de-lula-e-o-pacto-social | <https://profmatheus.com/2010/09/27/o-corpo-de-lula-e-o-pacto-social/> | cidadania, democracia, historia, politica | eleicoes-2010, lula |
| 2201 | post | 2010-09-27 | Marina foi a melhor no debate | marina-foi-a-melhor-no-debate | <https://profmatheus.com/2010/09/27/marina-foi-a-melhor-no-debate/> | midia, politica, representacao-politica | debate, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, marina, marina-silva, plinio, serra |
| 2199 | post | 2010-09-27 | Melhor esquecer | melhor-esquecer | <https://profmatheus.com/2010/09/27/melhor-esquecer/> | cidadania, democracia, politica, representacao-politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, marina, marina-silva, serra |
| 2197 | post | 2010-09-28 | Ficha Limpa: impasse pode custar R$ 7 mi | ficha-limpa-impasse-pode-custar-r-7-mi | <https://profmatheus.com/2010/09/28/ficha-limpa-impasse-pode-custar-r-7-mi/> | politica | eleicoes, eleicoes-2010, ficha-limpa, stf, supremo-tribunal-federal, tribunal-regional-eleitoral, tribunal-superior-eleitoral, tse |
| 2203 | post | 2010-09-28 | Roriz debocha da lei nas barbas da Justiça | roriz-debocha-da-lei-nas-barbas-da-justica | <https://profmatheus.com/2010/09/28/roriz-debocha-da-lei-nas-barbas-da-justica/> | cidadania, imoralidade, politica, representacao-politica | eleicoes, eleicoes-2010, ficha-limpa, joaquim-roriz, roriz, tribunal-regional-eleitoral, tribunal-superior-eleitoral |
| 2205 | post | 2010-09-29 | Revista derrapa. De novo. | revista-derrapa-de-novo | <https://profmatheus.com/2010/09/29/revista-derrapa-de-novo/> | imoralidade, politica | calunia, eleicao-presidencial, eleicoes, eleicoes-2010, midia, revista-veja, veja |
| 2208 | post | 2010-09-30 | Roriz, o macaco, a fraude e a piada do palhaço | roriz-o-macaco-a-fraude-e-a-piada-do-palhaco | <https://profmatheus.com/2010/09/30/roriz-o-macaco-a-fraude-e-a-piada-do-palhaco/> | cidadania, corrupcao, democracia, imoralidade, participacao-politica, politica, representacao-politica | distrito-federal, eleicoes, eleicoes-2010, governo-do-distrito-federal, joaquim-roriz, roriz |
| 2212 | post | 2010-09-30 | Roriz tentando comprar voto no STF por R$ 4,5 milhões | roriz-tentando-comprar-voto-no-stf-por-r-45-milhoes | <https://profmatheus.com/2010/09/30/roriz-tentando-comprar-voto-no-stf-por-r-45-milhoes/> | corrupcao, eleicoes-2010, imoralidade, politica | joaquim-roriz, roriz, stf, supremo-tribunal-federal |
| 2215 | post | 2010-10-01 | Isso sim era debate! | isso-sim-era-debate | <https://profmatheus.com/2010/10/01/isso-sim-era-debate/> | historia, politica | debate, eleicao-presidencial, eleicoes |
| 2218 | post | 2010-10-01 | Explicação do vídeo sobre Roriz (ver abaixo) | explicacao-do-video-sobre-roriz-ver-abaixo | <https://profmatheus.com/2010/10/01/explicacao-do-video-sobre-roriz-ver-abaixo/> | corrupcao, eleicoes-2010, imoralidade, politica | ficha-limpa, folha-de-s-paulo, joaquim-roriz, roriz, stf, supremo-tribunal-federal |
| 2223 | post | 2010-10-01 | Sobre o (fraco) debate de ontem | sobre-o-fraco-debate-de-ontem | <https://profmatheus.com/2010/10/01/sobre-o-fraco-debate-de-ontem/> | democracia, eleicoes-2010, participacao-politica, politica | debate, dilma, dilma-rousseff, jose-serra, marina, marina-silva, plinio, psdb, psol, pt, pv, serra |
| 2227 | post | 2010-10-01 | STF pede que o caso Roriz seja investigado | stf-pede-que-o-caso-roriz-seja-investigado | <https://profmatheus.com/2010/10/01/stf-pede-que-o-caso-roriz-seja-investigado/> | corrupcao, imoralidade, politica | ficha-limpa, joaquim-roriz, roriz, stf, supremo-tribunal-federal |
| 2232 | post | 2010-10-05 | Voto de desconfiança | voto-de-desconfianca | <https://profmatheus.com/2010/10/05/voto-de-desconfianca/> | democracia, politica | eleicao-presidencial, eleicoes, eleicoes-2010 |
| 2235 | post | 2010-10-06 | Marina admite seguir caminho diferente do PV e repete críticas a Dilma e Serra | marina-admite-seguir-caminho-diferente-do-pv-e-repete-criticas-a-dilma-e-serra | <https://profmatheus.com/2010/10/06/marina-admite-seguir-caminho-diferente-do-pv-e-repete-criticas-a-dilma-e-serra/> | democracia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, marina, marina-silva, psdb, pt, pv, serra |
| 2239 | post | 2010-10-06 | O imprevisível nas pesquisas | o-imprevisivel-nas-pesquisas | <https://profmatheus.com/2010/10/06/o-imprevisivel-nas-pesquisas/> | cultura, democracia, politica | campanha-eleitoral, eleicao-presidencial, eleicoes, eleicoes-2010, opiniao-publica, pesquisas-eleitorais |
| 2242 | post | 2010-10-07 | De quem serão os votos | de-quem-serao-os-votos | <https://profmatheus.com/2010/10/07/de-quem-serao-os-votos/> | politica | eleicao-presidencial, eleicoes, eleicoes-2010, marina, marina-silva |
| 2244 | post | 2010-10-07 | Toninho, Churchill e o demônio | toninho-churchill-e-o-demonio | <https://profmatheus.com/2010/10/07/toninho-churchill-e-o-demonio/> | cultura, democracia, politica | distrito-federal, eleicoes, eleicoes-2010, governo-do-distrito-federal, joaquim-roriz, pmdb, psc, psol, pt, roriz |
| 2246 | post | 2010-10-08 | Um presidente, não um santo | um-presidente-nao-um-santo | <https://profmatheus.com/2010/10/08/um-presidente-nao-um-santo/> | politica | eleicoes, eleicoes-2010, lula |
| 2251 | post | 2010-10-15 | "Efeito Tostines": ela cai por bater ou bate por cair? | efeito-tostines-ela-cai-por-bater-ou-bate-por-cair | <https://profmatheus.com/2010/10/15/efeito-tostines-ela-cai-por-bater-ou-bate-por-cair/> | politica | campanha-eleitoral, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, propaganda-eleitoral |
| 2254 | post | 2010-10-16 | É difícil fabricar caudilhos | e-dificil-fabricar-caudilhos | <https://profmatheus.com/2010/10/16/e-dificil-fabricar-caudilhos/> | politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, serra |
| 2257 | post | 2010-10-22 | Apenas 35 dos 513 deputados foram eleitos com os próprios votos | apenas-35-dos-513-deputados-foram-eleitos-com-os-proprios-votos | <https://profmatheus.com/2010/10/22/apenas-35-dos-513-deputados-foram-eleitos-com-os-proprios-votos/> | politica, representacao-politica | eleicoes, eleicoes-2010, sistema-eleitoral, sistema-partidario, sistema-proporcional |
| 2260 | post | 2010-10-22 | Votos com destino incerto e uma eleição sub judice | votos-com-destino-incerto-e-uma-eleicao-sub-judice | <https://profmatheus.com/2010/10/22/votos-com-destino-incerto-e-uma-eleicao-sub-judice/> | cultura, democracia, politica | eleicoes, eleicoes-2010, ficha-limpa, stf, supremo-tribunal-federal |
| 2264 | post | 2010-10-22 | Um festival de regressão | um-festival-de-regressao | <https://profmatheus.com/2010/10/22/um-festival-de-regressao/> | democracia, historia, politica | eleicoes, eleicoes-2010, estado-democratico, redemocratizacao |
| 2270 | post | 2010-10-25 | A semana de suspense | a-semana-de-suspense | <https://profmatheus.com/2010/10/25/a-semana-de-suspense/> | democracia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, jose-serra, lula, psdb, pt, serra |
| 2273 | post | 2010-10-25 | O movimento dos votos | o-movimento-dos-votos | <https://profmatheus.com/2010/10/25/o-movimento-dos-votos/> | democracia, politica | eleicao-presidencial, eleicoes, eleicoes-2010 |
| 2276 | post | 2010-10-25 | Sobre eleições e governos | sobre-eleicoes-e-governos | <https://profmatheus.com/2010/10/25/sobre-eleicoes-e-governos/> | democracia, participacao-politica, politica, representacao-politica | eleicao-presidencial, eleicoes, eleicoes-2010, sistema-eleitoral, sistema-partidario |
| 2280 | post | 2010-11-01 | A via Dilma | a-via-dilma | <https://profmatheus.com/2010/11/01/a-via-dilma/> | democracia, politica, representacao-politica | dilma, dilma-rousseff, getulio-vargas, vargas |
| 2284 | post | 2010-11-01 | Dilma e a reforma tributária | dilma-e-a-reforma-tributaria | <https://profmatheus.com/2010/11/01/dilma-e-a-reforma-tributaria/> | cidadania, economia, eleicoes-2010, politica | dilma, dilma-rousseff, eleicoes, reforma-economica, reforma-tributaria |
| 2288 | post | 2010-11-02 | Desafios para a presidente Dilma Rousseff | desafios-para-a-presidente-dilma-rousseff | <https://profmatheus.com/2010/11/02/desafios-para-a-presidente-dilma-rousseff/> | democracia, economia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010 |
| 2293 | post | 2010-11-03 | Pendências para a coligação vencedora | pendencias-para-a-coligacao-vencedora | <https://profmatheus.com/2010/11/03/pendencias-para-a-coligacao-vencedora/> | politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, governabilidade, michel-temer, oposicao, pmdb, pt, temer |
| 2297 | post | 2010-11-03 | Gilmar atirou no Congresso e no STF | gilmar-atirou-no-congresso-e-no-stf | <https://profmatheus.com/2010/11/03/gilmar-atirou-no-congresso-e-no-stf/> | cultura | gilmar-mendes, stf, supremo-tribunal-federal |
| 2301 | post | 2010-11-04 | A cor do mapa | a-cor-do-mapa | <https://profmatheus.com/2010/11/04/a-cor-do-mapa/> | cultura, democracia, politica | dilma, dilma-rousseff, eleicao-presidencial, eleicoes, eleicoes-2010, pesquisas-eleitorais, vox-populi |
| 2305 | post | 2010-11-08 | Dilma: a tortura julgada, a anistia sangrada | dilma-a-tortura-julgada-a-anistia-sangrada | <https://profmatheus.com/2010/11/08/dilma-a-tortura-julgada-a-anistia-sangrada/> | autoritarismo, cidadania, democracia, direitos-humanos, historia, politica | collor, dilma, dilma-rousseff, ditadura, fernando-collor, fernando-henrique-cardoso, fhc, itamar, itamar-franco, jose-sarney, lula, oab, ordem-dos-advogados-do-brasil, sarney, stf, supremo-tribunal-federal, tortura |
| 2308 | post | 2010-11-09 | Um presidente negro no Brasil | um-presidente-negro-no-brasil | <https://profmatheus.com/2010/11/09/um-presidente-negro-no-brasil/> | cidadania, democracia, direitos-humanos, historia, politica | eleicoes, justica |
| 2310 | post | 2010-11-09 | O Estado laico e pluralista e as Igrejas | o-estado-laico-e-pluralista-e-as-igrejas | <https://profmatheus.com/2010/11/09/o-estado-laico-e-pluralista-e-as-igrejas/> | democracia, politica | estado, religiao |
| 2312 | post | 2010-11-10 | Cota de ministras e políticas de gênero | cota-de-ministras-e-politicas-de-genero | <https://profmatheus.com/2010/11/10/cota-de-ministras-e-politicas-de-genero/> | cidadania, democracia, politica | cotas, dilma, dilma-rousseff |
| 2316 | post | 2010-11-10 | O que há de bom no segundo turno? | o-que-ha-de-bom-no-segundo-turno | <https://profmatheus.com/2010/11/10/o-que-ha-de-bom-no-segundo-turno/> | cultura, democracia, politica | eleicoes, eleicoes-2010, segundo-turno |
| 2320 | post | 2010-11-11 | Perdoa-me por me traíres! | perdoa-me-por-me-traires | <https://profmatheus.com/2010/11/11/perdoa-me-por-me-traires/> | politica | clientelismo, eleicoes, jogo-politico, nepotismo |
| 2323 | post | 2010-11-16 | O presente dos desastres | o-presente-dos-desastres | <https://profmatheus.com/2010/11/16/o-presente-dos-desastres/> | politica | lula, presidencia |
| 2328 | post | 2010-11-17 | O pensador que desmistificou o Estado e seus governantes | o-pensador-que-desmistificou-o-estado-e-seus-governantes | <https://profmatheus.com/2010/11/17/o-pensador-que-desmistificou-o-estado-e-seus-governantes/> | cultura, historia, politica | ciencia-politica, estado, maquiavel, renascimento, teoria-geral-do-estado |
| 2330 | post | 2010-11-18 | Suplentes: em quem você votou e nem sabia | suplentes-em-quem-voce-votou-e-nem-sabia | <https://profmatheus.com/2010/11/18/suplentes-em-quem-voce-votou-e-nem-sabia/> | cidadania, imoralidade, politica | eleicoes, eleicoes-2010, suplentes |
| 2332 | post | 2010-11-19 | Contexto histórico: filosofia ocidental associa o conceito de república à democracia | contexto-historico-filosofia-ocidental-associa-o-conceito-de-republica-a-democracia | <https://profmatheus.com/2010/11/19/contexto-historico-filosofia-ocidental-associa-o-conceito-de-republica-a-democracia/> | democracia, historia, politica | estados-unidos, eua, filosofia, republica |
| 2334 | post | 2011-01-03 | Feliz 2011! | feliz-2011 | <https://profmatheus.com/2011/01/03/feliz-2011/> | midia | 2011 |
| 2336 | post | 2011-01-08 | Ainda a descontração | ainda-a-descontracao | <https://profmatheus.com/2011/01/08/ainda-a-descontracao/> | midia | 2011 |
| 2338 | post | 2011-01-17 | Na pele do outro | na-pele-do-outro | <https://profmatheus.com/2011/01/17/na-pele-do-outro/> | cidadania | intolerancia, tolerancia |
| 2342 | post | 2011-01-19 | Estamos longe de ter enterrado Hitler | estamos-longe-de-ter-enterrado-hitler | <https://profmatheus.com/2011/01/19/estamos-longe-de-ter-enterrado-hitler/> | autoritarismo, historia | adolf-hitler, alemanha, berlim, hitler, nazismo, segunda-guerra-mundial |
| 2344 | post | 2011-01-20 | Making Holocaust Remembrance Matter | making-holocaust-remembrance-matter | <https://profmatheus.com/2011/01/20/making-holocaust-remembrance-matter/> | autoritarismo, democracia, direitos-humanos, historia | auschwitz, holocausto, nazismo, segunda-guerra-mundial |
| 2347 | post | 2011-02-01 | Esfinge egípcia | esfinge-egipcia | <https://profmatheus.com/2011/02/01/esfinge-egipcia/> | autoritarismo, cidadania, democracia, direitos-humanos, participacao-politica, politica, representacao-politica | economia, egito, hosni-mubarak, mubarak, muculmanos, mudancas |
| 2351 | post | 2011-02-02 | O novo Congresso | o-novo-congresso | <https://profmatheus.com/2011/02/02/o-novo-congresso/> | democracia, eleicoes-2010, politica, representacao-politica | camara-dos-deputados, congresso-nacional, dem, dilma, dilma-rousseff, executivo, legislativo, palacio-do-planalto, pmdb, poder-executivo, poder-legislativo, pp, pps, psdb, pt, reforma-politica, senado-federal |
| 2353 | post | 2011-02-03 | Marca do atraso político | marca-do-atraso-politico | <https://profmatheus.com/2011/02/03/marca-do-atraso-politico/> | cidadania, democracia, politica, representacao-politica | jose-sarney, sarney, senado-federal |
| 2357 | post | 2011-02-04 | Mudança de rumo | mudanca-de-rumo | <https://profmatheus.com/2011/02/04/mudanca-de-rumo/> | autoritarismo, corrupcao, democracia, direitos-humanos, participacao-politica, politica, representacao-politica | egito, mudancas, oriente-medio |
| 2361 | post | 2011-02-05 | A realidade do poder virtual | a-realidade-do-poder-virtual | <https://profmatheus.com/2011/02/05/a-realidade-do-poder-virtual/> | cultura, democracia, participacao-politica, politica, representacao-politica | midia, twitter |
| 2364 | post | 2011-02-08 | O apagão do Nordeste iluminou a face enrugada do governo que já nasceu velho | o-apagao-do-nordeste-iluminou-a-face-enrugada-do-governo-que-ja-nasceu-velho | <https://profmatheus.com/2011/02/08/o-apagao-do-nordeste-iluminou-a-face-enrugada-do-governo-que-ja-nasceu-velho/> | politica | apagao, blecaute, dilma, dilma-rousseff, edison-lobao, fernando-henrique-cardoso, fhc, jose-sarney, lula, sarney |
| 2368 | post | 2011-02-08 | A extinção de dezessete tribunais | a-extincao-de-dezessete-tribunais | <https://profmatheus.com/2011/02/08/a-extincao-de-dezessete-tribunais/> | cultura, democracia, politica | brasil, franca, judiciario, poder-judiciario, tribunais |
| 2371 | post | 2011-02-08 | PMDB lança manisfesto contra fisiologismo do partido | pmdb-lanca-manisfesto-contra-fisiologismo-do-partido | <https://profmatheus.com/2011/02/08/pmdb-lanca-manisfesto-contra-fisiologismo-do-partido/> | politica | fisiologismo, pmdb |
| 2376 | post | 2011-02-09 | Uma nova política democrática | uma-nova-politica-democratica | <https://profmatheus.com/2011/02/09/uma-nova-politica-democratica/> | cidadania, democracia, participacao-politica, politica | estado, estado-democratico-de-direito, movimentos-sociais, reforma-do-estado |
| 2381 | post | 2011-02-10 | Desemprego é maior entre os que ganham menos, diz Ipea | desemprego-e-maior-entre-os-que-ganham-menos-diz-ipea | <https://profmatheus.com/2011/02/10/desemprego-e-maior-entre-os-que-ganham-menos-diz-ipea/> | economia | desemprego, desigualdades-sociais, instituto-de-pesquisa-economica-aplicada, ipea |
| 2384 | post | 2011-02-11 | Movimento egípcio começou com indignação e uma página no Facebook | movimento-egipcio-comecou-com-indignacao-e-uma-pagina-no-facebook | <https://profmatheus.com/2011/02/11/movimento-egipcio-comecou-com-indignacao-e-uma-pagina-no-facebook/> | autoritarismo, cidadania, democracia, participacao-politica, politica, representacao-politica | egito, facebook, mudancas, reforma-politica, youtube |
| 2387 | post | 2011-02-14 | Boa fala | boa-fala | <https://profmatheus.com/2011/02/14/boa-fala/> | cidadania, politica | dilma, dilma-rousseff, educacao, fernando-henrique-cardoso, fhc |
| 2390 | post | 2011-02-16 | Ditaduras nunca mais | ditaduras-nunca-mais | <https://profmatheus.com/2011/02/16/ditaduras-nunca-mais/> | autoritarismo, democracia, politica, representacao-politica | argelia, ditadura, egito, reforma-politica |
| 2393 | post | 2011-02-17 | Sob nova (?) direção | sob-nova-direcao | <https://profmatheus.com/2011/02/17/sob-nova-direcao/> | politica | dilma, dilma-rousseff, lula, pmdb, psdb, pt, salario-minimo |
| 2397 | post | 2011-02-25 | Dilma pede pente-fino no projeto de Franklin Martins que regula mídia | dilma-pede-pente-fino-no-projeto-de-franklin-martins-que-regula-midia | <https://profmatheus.com/2011/02/25/dilma-pede-pente-fino-no-projeto-de-franklin-martins-que-regula-midia/> | politica | dilma, dilma-rousseff, midia |
| 2401 | post | 2011-02-28 | Como ficaria a Líbia sem Khadafi | como-ficaria-a-libia-sem-khadafi | <https://profmatheus.com/2011/02/28/como-ficaria-a-libia-sem-khadafi/> | autoritarismo, democracia, direitos-humanos, participacao-politica, politica, representacao-politica | egito, estado, estado-democratico, golpe-de-estado, khadafi, libia, muamar-khadafi, redemocratizacao, reforma-do-estado, tunisia |
| 2404 | post | 2011-03-01 | Tesoura e Tesouro | tesoura-e-tesouro | <https://profmatheus.com/2011/03/01/tesoura-e-tesouro/> | democracia, economia, politica | bndes |
| 2407 | post | 2011-03-16 | Reforma política: suplência, posse, voto facultativo e reeleição serão discutidos nesta semana | reforma-politica-suplencia-posse-voto-facultativo-e-reeleicao-serao-discutidos-nesta-semana | <https://profmatheus.com/2011/03/16/reforma-politica-suplencia-posse-voto-facultativo-e-reeleicao-serao-discutidos-nesta-semana/> | democracia, participacao-politica, politica, representacao-politica | executivo, poder-executivo, reeleicao, reforma-politica, senado-federal, suplentes, voto-facultativo, voto-obrigatorio |
| 2411 | post | 2011-03-18 | Comissão aprova voto obrigatório e fim da reeleição para o Executivo | comissao-aprova-voto-obrigatorio-e-fim-da-reeleicao-para-o-executivo | <https://profmatheus.com/2011/03/18/comissao-aprova-voto-obrigatorio-e-fim-da-reeleicao-para-o-executivo/> | democracia, participacao-politica, politica, representacao-politica | reeleicao, reforma-politica, voto-facultativo, voto-obrigatorio |
| 2414 | post | 2011-03-24 | Supremo derruba validade da ficha limpa nas eleições de 2010 | supremo-derruba-validade-da-ficha-limpa-nas-eleicoes-de-2010 | <https://profmatheus.com/2011/03/24/supremo-derruba-validade-da-ficha-limpa-nas-eleicoes-de-2010/> | cidadania, cultura, democracia, eleicoes-2010, imoralidade, participacao-politica, politica, representacao-politica | ficha-limpa, stf, supremo-tribunal-federal |
| 2418 | post | 2011-03-25 | Alerta: retrocesso | alerta-retrocesso | <https://profmatheus.com/2011/03/25/alerta-retrocesso/> | cidadania, democracia, eleicoes-2010, participacao-politica, politica | distrito-federal, governo-do-distrito-federal |
| 2420 | post | 2011-03-25 | A boa judicialização | a-boa-judicializacao | <https://profmatheus.com/2011/03/25/a-boa-judicializacao/> | cidadania, democracia, participacao-politica, politica, representacao-politica | ficha-limpa |
| 2422 | post | 2011-03-26 | A um passo do linchamento | a-um-passo-do-linchamento | <https://profmatheus.com/2011/03/26/a-um-passo-do-linchamento/> | cidadania, democracia, politica | ficha-limpa |
| 2424 | post | 2011-03-26 | Pela moralidade | pela-moralidade | <https://profmatheus.com/2011/03/26/pela-moralidade/> | cidadania, democracia, participacao-politica, politica | ficha-limpa |
| 2427 | post | 2011-04-01 | Gosto pelo teatro | gosto-pelo-teatro | <https://profmatheus.com/2011/04/01/gosto-pelo-teatro/> | economia, imoralidade, midia, politica, politica-externa | alemanha, angela-merkel, banco-mundial, europa, fernando-henrique-cardoso, fhc, fmi, fundo-monetario-internacional, governo, governo-brasileiro, lula, merkel, uniao-europeia |
| 2429 | post | 2011-04-02 | Reforma política sem rumo (Editorial) | reforma-politica-sem-rumo-editorial | <https://profmatheus.com/2011/04/02/reforma-politica-sem-rumo-editorial/> | cultura, democracia, participacao-politica, politica, representacao-politica | congresso-nacional, lista-fechada, reforma-politica, senado-federal |
| 2432 | post | 2011-04-04 | A cabeça na bandeja | a-cabeca-na-bandeja | <https://profmatheus.com/2011/04/04/a-cabeca-na-bandeja/> | imoralidade | vale |
| 2437 | post | 2011-04-04 | Proposta política incompleta | proposta-politica-incompleta | <https://profmatheus.com/2011/04/04/proposta-politica-incompleta/> | politica | cristovam-buarque, reforma-politica, videos |
| 2435 | post | 2011-04-05 | Maioria virtual | maioria-virtual | <https://profmatheus.com/2011/04/05/maioria-virtual/> | cidadania, cultura, democracia, participacao-politica, politica, representacao-politica | clausula-de-barreira, congresso-nacional, dilma, dilma-rousseff, fidelidade-partidaria, governabilidade, governo, legislacao-eleitoral, lista-fechada, reforma-politica, representacao, sistema-eleitoral, sistema-partidario, sistema-politico, sistema-proporcional, stf, supremo-tribunal-federal |
| 2441 | post | 2011-04-06 | Os rumos da oposição | os-rumos-da-oposicao | <https://profmatheus.com/2011/04/06/os-rumos-da-oposicao/> | democracia, politica | aecio, aecio-neves, dilma, dilma-rousseff, fernando-henrique-cardoso, fhc, oposicao, psdb, pt |
| 2443 | post | 2011-04-07 | Os americanos e a reforma política | os-americanos-e-a-reforma-politica | <https://profmatheus.com/2011/04/07/os-americanos-e-a-reforma-politica/> | cidadania, democracia, historia, participacao-politica, politica, representacao-politica | camara-dos-deputados, codigo-eleitoral, estados-unidos, eua, executivo, poder-executivo |
| 2445 | post | 2011-04-08 | A chance de uma oposição de fato | a-chance-de-uma-oposicao-de-fato | <https://profmatheus.com/2011/04/08/a-chance-de-uma-oposicao-de-fato/> | democracia, politica | aecio, aecio-neves, congresso-nacional, dem, dilma, dilma-rousseff, gilberto-kassab, jose-serra, kassab, oposicao, palacio-do-planalto, pps, psd, psdb, pt, serra |
| 2449 | post | 2011-04-11 | Oposição enxerga acertos em Dilma e se desnorteia | oposicao-enxerga-acertos-em-dilma-e-se-desnorteia | <https://profmatheus.com/2011/04/11/oposicao-enxerga-acertos-em-dilma-e-se-desnorteia/> | democracia, eleicoes-2010, politica | aecio, aecio-neves, dem, dilma, dilma-rousseff, fernando-henrique-cardoso, fhc, gilberto-kassab, kassab, lula, oposicao, psdb, pt |
| 2453 | post | 2011-04-12 | Há 50 anos, homem chegava ao espaço pela primeira vez | ha-50-anos-homem-chegava-ao-espaco-pela-primeira-vez | <https://profmatheus.com/2011/04/12/ha-50-anos-homem-chegava-ao-espaco-pela-primeira-vez/> | historia, politica, relacoes-internacionais | estados-unidos, eua, gagarin, guerra-fria, uniao-sovietica, urss, yuri-gagarin |
| 2458 | post | 2011-04-13 | Uso político da desgraça alheia | uso-politico-da-desgraca-alheia | <https://profmatheus.com/2011/04/13/uso-politico-da-desgraca-alheia/> | cidadania, democracia, direitos-humanos, participacao-politica, politica, representacao-politica | camara-dos-deputados, comissao-de-constituicao-e-justica, congresso-nacional, jose-sarney, plebiscito, sarney, senado-federal |
| 2460 | post | 2011-04-13 | Relatório da Reforma Política será entregue na quarta-feira (13/04) | relatorio-da-reforma-politica-sera-entregue-na-quarta-feira-1304 | <https://profmatheus.com/2011/04/13/relatorio-da-reforma-politica-sera-entregue-na-quarta-feira-1304/> | cidadania, cultura, democracia, eleicoes-2012, eleicoes-2014, politica, representacao-politica | comissao-de-constituicao-e-justica, jose-sarney, reforma-politica, sarney |
| 2462 | post | 2011-04-14 | Fukushima e o lobby do carvão | fukushima-e-o-lobby-do-carvao | <https://profmatheus.com/2011/04/14/fukushima-e-o-lobby-do-carvao/> | cidadania, cultura, economia | biocombustiveis, carvao, chernobyl, energia, energia-eolica, energia-fossil, energia-nuclear, energia-solar, fukushima, material-nuclear, petroleo, tecnologias-alternativas |
| 2464 | post | 2011-04-14 | O texto devastador de FHC | o-texto-devastador-de-fhc | <https://profmatheus.com/2011/04/14/o-texto-devastador-de-fhc/> | democracia, eleicoes-2012, eleicoes-2014, midia, participacao-politica, politica, representacao-politica | aecio, aecio-neves, alckmin, dem, dilma, dilma-rousseff, estadao, fernando-henrique-cardoso, fhc, folha, folha-de-s-paulo, folha-de-sao-paulo, geraldo-alckmin, jose-serra, lula, o-estado-de-s-paulo, o-estado-de-sao-paulo, oposicao, psdb, pt, serra |
| 2466 | post | 2011-04-16 | Preconceito ideológico prejudica Copa | preconceito-ideologico-prejudica-copa | <https://profmatheus.com/2011/04/16/preconceito-ideologico-prejudica-copa/> | imoralidade, politica | aeroportos, copa, copa-2014, incompetencia, infraero, instituto-de-pesquisa-economica-aplicada, ipea |
| 2470 | post | 2011-04-17 | Deputado do PDT que rejeitou benefícios cria inimigos na Câmara | deputado-do-pdt-que-rejeitou-beneficios-cria-inimigos-na-camara | <https://profmatheus.com/2011/04/17/deputado-do-pdt-que-rejeitou-beneficios-cria-inimigos-na-camara/> | cidadania, cultura, democracia, participacao-politica, politica, representacao-politica | arruda, camara-dos-deputados, camara-legislativa-do-distrito-federal, cldf, congresso-nacional, corrupcao, dilma, dilma-rousseff, distrito-federal, fim-do-voto-obrigatorio, financiamento-publico, jose-roberto-arruda, marina, marina-silva, reeleicao, reforma-do-estado, reforma-economica, reforma-politica, reforma-tributaria, reguffe, voto-facultativo, voto-obrigatorio |
| 2473 | post | 2011-04-18 | Classe média, povão e lorota | classe-media-povao-e-lorota | <https://profmatheus.com/2011/04/18/classe-media-povao-e-lorota/> | cidadania, cultura, democracia, economia, politica | aecio, aecio-neves, fernando-henrique-cardoso, fhc, lula, oposicao, partidos-politicos, povo, psdb, pt, sistema-partidario |
| 2476 | post | 2011-04-18 | Aonde vai a nova classe média | aonde-vai-a-nova-classe-media | <https://profmatheus.com/2011/04/18/aonde-vai-a-nova-classe-media/> | cidadania, cultura, democracia, economia, eleicoes-2010, eleicoes-2012, eleicoes-2014, midia, participacao-politica, politica, reforma-politica, representacao-politica | aecio, aecio-neves, classe-media, dilma, dilma-rousseff, fernando-henrique-cardoso, fhc, oposicao, psdb, pt |
| 2480 | post | 2011-04-19 | Aí fica difícil | ai-fica-dificil | <https://profmatheus.com/2011/04/19/ai-fica-dificil/> | cultura, democracia, economia, politica | classe-media, clientelismo, fernando-henrique-cardoso, fhc, lula, mobilidade-social, oposicao, pobres, psdb, pt, ricos |
| 2487 | post | 2011-04-25 | A falácia do "fim das ideologias" | a-falacia-do-fim-das-ideologias | <https://profmatheus.com/2011/04/25/a-falacia-do-fim-das-ideologias/> | cultura, politica, representacao-politica | bobbio, centro, direita, epoca, esquerda, ideologia, lula, mensalao, norberto-bobbio, partidos-politicos, psd, revista-epoca |
| 2490 | post | 2011-04-26 | Fusão, prós e contras | fusao-pros-e-contras | <https://profmatheus.com/2011/04/26/fusao-pros-e-contras/> | democracia, eleicoes-2014, oposicao, partidos-politicos, politica | agripino-maia, alckmin, dem, fernando-henrique-cardoso, fhc, geraldo-alckmin, gilberto-kassab, jose-serra, kassab, pps, psd, psdb, serra |
| 2493 | post | 2011-04-27 | PSD é golpe na fidelidade partidária | psd-e-golpe-na-fidelidade-partidaria | <https://profmatheus.com/2011/04/27/psd-e-golpe-na-fidelidade-partidaria/> | democracia, imoralidade, participacao-politica, partidos-politicos, politica, representacao-politica | dem, dilma, dilma-rousseff, fidelidade-partidaria, gilberto-kassab, kassab, oposicao, pps, psd, psdb, pt, ptb, representacao, tribunal-superior-eleitoral, tse |
| 2497 | post | 2011-04-28 | A conta-gotas | a-conta-gotas | <https://profmatheus.com/2011/04/28/a-conta-gotas/> | democracia, imoralidade, politica | aeroportos, banco-central, copa, copa-2014, dilma, dilma-rousseff, henrique-meirelles, infraero, infraestrutura, ipea, olimpiadas, privatizacao, psdb, pt |
| 2504 | post | 2011-04-28 | Ministros do STF: falta ideologia aos partidos | ministros-do-stf-falta-ideologia-aos-partidos | <https://profmatheus.com/2011/04/28/ministros-do-stf-falta-ideologia-aos-partidos/> | democracia, participacao-politica, politica, representacao-politica | camara-dos-deputados, coligacoes, coligacoes-partidarias, fidelidade-partidaria, partidos-politicos, sistema-partidario, stf, suplentes, supremo-tribunal-federal |
| 2500 | post | 2011-04-28 | Jarbas Vasconcelos diz que Senado parece buscar o suicídio | jarbas-vasconcelos-diz-que-senado-parece-buscar-o-suicidio | <https://profmatheus.com/2011/04/28/jarbas-vasconcelos-diz-que-senado-parece-buscar-o-suicidio/> | corrupcao, democracia, politica | conselho-de-etica, jose-sarney, sarney, senado-federal |
| 2508 | post | 2011-05-02 | Bem vindo, Delúbio! | bem-vindo-delubio | <https://profmatheus.com/2011/05/02/bem-vindo-delubio/> | corrupcao, imoralidade, partidos-politicos, politica | delubio, delubio-soares, impunidade, lula, mensalao, pt, stf, supremo-tribunal-federal |
| 2510 | post | 2011-05-02 | O outro lado da reforma política | o-outro-lado-da-reforma-politica | <https://profmatheus.com/2011/05/02/o-outro-lado-da-reforma-politica/> | cidadania, cultura, democracia, participacao-politica, partidos-politicos, politica, representacao-politica | coligacoes, coligacoes-partidarias, congresso-nacional, constituicao, executivo, financiamento-publico, legislativo, lista-fechada, medida-provisoria, orcamento, poder-executivo, poder-legislativo, reforma-politica, sistema-eleitoral |
| 2512 | post | 2011-05-03 | Arnaldo Madeira: "Voto distrital é mais simples e menos sujeito à corrupção" | arnaldo-madeira-voto-distrital-e-mais-simples-e-menos-sujeito-a-corrupcao | <https://profmatheus.com/2011/05/03/arnaldo-madeira-voto-distrital-e-mais-simples-e-menos-sujeito-a-corrupcao/> | cidadania, cultura, democracia, oposicao, participacao-politica, partidos-politicos, politica, representacao-politica | pmdb, psdb, pt, reforma-eleitoral, reforma-politica, representacao, sistema-eleitoral, sistema-partidario, sistema-politico, sistema-proporcional, voto-distrital, voto-distrital-misto |
| 2515 | post | 2011-05-08 | De: Roger Para: Dilma | de-roger-para-dilma | <https://profmatheus.com/2011/05/08/de-roger-para-dilma/> | cidadania, corrupcao, economia, patrimonialismo, politica | dilma, dilma-rousseff, pt, roger-agnelli, vale |
| 2518 | post | 2011-05-09 | 66 anos do fim da Segunda Guerra Mundial | 66-anos-do-fim-da-segunda-guerra-mundial | <https://profmatheus.com/2011/05/09/66-anos-do-fim-da-segunda-guerra-mundial/> | democracia, historia, relacoes-internacionais | alemanha, aliados, dia-da-vitoria, eixo, estados-unidos, eua, exercito-vermelho, polonia, russia, segunda-guerra-mundial, uniao-sovietica, urss |
| 2543 | post | 2011-05-16 | A frágil lealdade da base | a-fragil-lealdade-da-base | <https://profmatheus.com/2011/05/16/a-fragil-lealdade-da-base/> | democracia, partidos-politicos, politica | camara-dos-deputados, dilma, dilma-rousseff, executivo, palacio-do-planalto, poder-executivo, poder-legislativo |
| 2546 | post | 2011-05-18 | Governo derrota oposição e evita em plenário a convocação de Palocci na Câmara | governo-derrota-oposicao-e-evita-em-plenario-a-convocacao-de-palocci-na-camara | <https://profmatheus.com/2011/05/18/governo-derrota-oposicao-e-evita-em-plenario-a-convocacao-de-palocci-na-camara/> | democracia, politica | antonio-palocci, casa-civil, congresso-nacional, dem, dilma, dilma-rousseff, governo, lula, palocci, pps, psc, psdb, psol, pt, pv |
| 2548 | post | 2011-05-29 | Desgastada com ação de Lula, Dilma chama base e põe à prova poder político | desgastada-com-acao-de-lula-dilma-chama-base-e-poe-a-prova-poder-politico | <https://profmatheus.com/2011/05/29/desgastada-com-acao-de-lula-dilma-chama-base-e-poe-a-prova-poder-politico/> | partidos-politicos, politica | aecio, aecio-neves, antonio-palocci, dilma, dilma-rousseff, lula, palocci, pmdb, psdb |
| 2552 | post | 2011-05-29 | Os limites na regulação da internet | os-limites-na-regulacao-da-internet | <https://profmatheus.com/2011/05/29/os-limites-na-regulacao-da-internet/> | cidadania, democracia, midia, politica, relacoes-internacionais, representacao-politica | facebook, g-8, google, internet |
| 2555 | post | 2011-05-30 | O PT esqueceu os trabalhadores | o-pt-esqueceu-os-trabalhadores | <https://profmatheus.com/2011/05/30/o-pt-esqueceu-os-trabalhadores/> | corrupcao, democracia, midia, oposicao, politica | antonio-palocci, casa-civil, dilma, dilma-rousseff, dirceu, jose-dirceu, lula, palocci, pt |
| 2557 | post | 2011-05-30 | Política e democracia | politica-e-democracia | <https://profmatheus.com/2011/05/30/politica-e-democracia/> | democracia, oposicao, partidos-politicos, politica | collor, congresso-nacional, dilma, dilma-rousseff, fernando-collor, lula |
| 2563 | post | 2011-05-31 | Vergonha nacional | vergonha-nacional | <https://profmatheus.com/2011/05/31/vergonha-nacional/> | imoralidade, politica | cristovam-buarque, hitler, mec, senado-federal, stalin |
| 2567 | post | 2011-06-05 | Tapajós e Carajás seriam estados inviáveis, calcula economista do Ipea | tapajos-e-carajas-seriam-estados-inviaveis-calcula-economista-do-ipea | <https://profmatheus.com/2011/06/05/tapajos-e-carajas-seriam-estados-inviaveis-calcula-economista-do-ipea/> | economia, infraestrutura, politica | carajas, ipea, para, tapajos |
| 2570 | post | 2011-06-10 | As amazonas petistas | as-amazonas-petistas | <https://profmatheus.com/2011/06/10/as-amazonas-petistas/> | oposicao, partidos-politicos, politica | antonio-palocci, articulacao, articulacao-politica, dilma, dilma-rousseff, dirceu, ideli-salvatti, jose-dirceu, lula, michel-temer, palocci, pmdb, pt, salvatti, temer |
| 2573 | post | 2011-07-05 | Peça desculpas, Cabral! | peca-desculpas-cabral | <https://profmatheus.com/2011/07/05/peca-desculpas-cabral/> | imoralidade, politica | cabral, eike-batista, etica, moralidade, pmdb, sergio-cabral |
| 2576 | post | 2011-07-10 | Processo pervertido | processo-pervertido | <https://profmatheus.com/2011/07/10/processo-pervertido/> | politica | — |
| 2581 | post | 2011-07-11 | Quem autorizou? | quem-autorizou | <https://profmatheus.com/2011/07/11/quem-autorizou/> | politica | — |
| 2583 | post | 2011-07-12 | Nosso Presidencialismo | nosso-presidencialismo | <https://profmatheus.com/2011/07/12/nosso-presidencialismo/> | politica | — |
| 2585 | post | 2011-07-13 | A crença de que a felicidade é um direito tem tornado despreparada a geração mais preparada | a-crenca-de-que-a-felicidade-e-um-direito-tem-tornado-despreparada-a-geracao-mais-preparada | <https://profmatheus.com/2011/07/13/a-crenca-de-que-a-felicidade-e-um-direito-tem-tornado-despreparada-a-geracao-mais-preparada/> | cidadania | juventude |
| 2591 | post | 2011-08-16 | Retornando... | retornando | <https://profmatheus.com/2011/08/16/retornando/> | historia | diversos |
| 2597 | post | 2011-10-10 | Já somos 7 bilhões de pessoas. E agora? | ja-somos-7-bilhoes-de-pessoas-e-agora | <https://profmatheus.com/2011/10/10/ja-somos-7-bilhoes-de-pessoas-e-agora/> | uncategorized | meio-ambiente |
| 2600 | post | 2011-10-17 | Diário madeirense Cidade despede-se do papel | diario-madeirense-cidade-despede-se-do-papel | <https://profmatheus.com/2011/10/17/diario-madeirense-cidade-despede-se-do-papel/> | cultura, midia | internet, jornalismo |
| 2603 | post | 2011-10-24 | Incentivos perdulários | incentivos-perdularios | <https://profmatheus.com/2011/10/24/incentivos-perdularios/> | corrupcao, economia, infraestrutura, politica | congresso-nacional, ipea, lula, orcamento |
| 2607 | post | 2011-10-25 | As piores razões | as-piores-razoes | <https://profmatheus.com/2011/10/25/as-piores-razoes/> | corrupcao, economia, imoralidade, partidos-politicos, politica | dilma, dilma-rousseff, lula, pcdob, pmdb, pt |
| 2610 | post | 2011-10-26 | Riqueza dos brasileiros hoje equivale à dos americanos em 1925 | riqueza-dos-brasileiros-hoje-equivale-a-dos-americanos-em-1925 | <https://profmatheus.com/2011/10/26/riqueza-dos-brasileiros-hoje-equivale-a-dos-americanos-em-1925/> | economia, historia | brasil, credit-suisse, estados-unidos, eua |
| 2613 | post | 2011-10-26 | Memória viva | memoria-viva | <https://profmatheus.com/2011/10/26/memoria-viva/> | democracia, economia, eleicoes, politica | america-latina, argentina, cristina-kirchner, divida-externa, emprego, estados-unidos, estagnacao, eua, grecia, inflacao, juros, kirchner, renda |
| 2616 | post | 2011-10-27 | Supremo mantém validade do Exame da OAB | supremo-mantem-validade-do-exame-da-oab | <https://profmatheus.com/2011/10/27/supremo-mantem-validade-do-exame-da-oab/> | politica | — |
| 2617 | post | 2011-10-28 | Lembranças de Auschwitz | lembrancas-de-auschwitz | <https://profmatheus.com/2011/10/28/lembrancas-de-auschwitz/> | direitos-humanos, historia | auschwitz, holocausto |
| 2619 | post | 2011-10-28 | Política digitalizada (ou: exemplo para o Brasil) | politica-digitalizada-ou-exemplo-para-o-brasil | <https://profmatheus.com/2011/10/28/politica-digitalizada-ou-exemplo-para-o-brasil/> | politica | — |
| 2620 | post | 2011-10-31 | Sobre o novo ministro, Aldo Rebelo | sobre-o-novo-ministro-aldo-rebelo | <https://profmatheus.com/2011/10/31/sobre-o-novo-ministro-aldo-rebelo/> | partidos-politicos, politica | aldo-rebelo, dilma, dilma-rousseff, orlando-silva, pcdob |
| 2626 | post | 2011-11-01 | A pesquisa científica nas Faculdades de Direito | a-pesquisa-cientifica-nas-faculdades-de-direito | <https://profmatheus.com/2011/11/01/a-pesquisa-cientifica-nas-faculdades-de-direito/> | politica | — |
| 2627 | post | 2011-11-03 | Banco Central administrando a política econômica (?) | banco-central-administrando-a-politica-economica | <https://profmatheus.com/2011/11/03/banco-central-administrando-a-politica-economica/> | politica | — |
| 2628 | post | 2011-11-03 | Isso sim é desenvolvimento | isso-sim-e-desenvolvimento | <https://profmatheus.com/2011/11/03/isso-sim-e-desenvolvimento/> | cultura, economia, politica | alemanha, angela-merkel, energia, energia-eolica, energia-fossil, energia-nuclear, energia-solar, meio-ambiente, merkel |
| 2640 | post | 2011-11-05 | Esta é apenas para quem conhece | esta-e-apenas-para-quem-conhece-2 | <https://profmatheus.com/2011/11/05/esta-e-apenas-para-quem-conhece-2/> | cidadania, cultura, democracia, participacao-politica, politica | ideologia, mentalidade, mudancas, revolucao, v, v-de-vinganca |
| 2644 | post | 2011-11-06 | A responsabilidade de cada um | a-responsabilidade-de-cada-um | <https://profmatheus.com/2011/11/06/a-responsabilidade-de-cada-um/> | cidadania, politica | tecnologia |
| 2647 | post | 2011-11-06 | Incentivo às mudanças | incentivo-as-mudancas | <https://profmatheus.com/2011/11/06/incentivo-as-mudancas/> | cidadania, cultura, democracia, participacao-politica, politica | mudanca, revolucao, v-de-vinganca |
| 2648 | post | 2011-11-06 | O mundo precisa mudar | o-mundo-precisa-mudar | <https://profmatheus.com/2011/11/06/o-mundo-precisa-mudar/> | cidadania, direitos-humanos, politica | fome, mudancas |
| 2652 | post | 2011-11-06 | Matemáticos revelam rede capitalista que domina o mundo | matematicos-revelam-rede-capitalista-que-domina-o-mundo | <https://profmatheus.com/2011/11/06/matematicos-revelam-rede-capitalista-que-domina-o-mundo/> | economia, imoralidade, politica | bancos, desigualdades-sociais, poder-economico |
| 2654 | post | 2011-11-07 | Livros físicos ou digitais? | livros-fisicos-ou-digitais | <https://profmatheus.com/2011/11/07/livros-fisicos-ou-digitais/> | cultura, politica | educacao, ipad, tecnologia |
| 2659 | post | 2011-11-08 | Aviso prévio para Lupi | aviso-previo-para-lupi | <https://profmatheus.com/2011/11/08/aviso-previo-para-lupi/> | politica | — |
| 2660 | post | 2011-11-09 | Osteoporose ministerial | osteoporose-ministerial | <https://profmatheus.com/2011/11/09/osteoporose-ministerial/> | corrupcao, partidos-politicos, politica | dilma, dilma-rousseff, lula, moral |
| 2669 | post | 2011-11-10 | Contra os feiticeiros | contra-os-feiticeiros | <https://profmatheus.com/2011/11/10/contra-os-feiticeiros/> | cidadania, cultura, democracia, participacao-politica, politica | africa, estados-unidos, eua, europa, redes-sociais, revolucao, revolucao-arabe, revolucao-islamica, tecnologia |
| 2674 | post | 2011-11-10 | O Supremo e a Lei da Ficha Limpa | o-supremo-e-a-lei-da-ficha-limpa | <https://profmatheus.com/2011/11/10/o-supremo-e-a-lei-da-ficha-limpa/> | cidadania, corrupcao, democracia, eleicoes-2012, participacao-politica, politica, reforma-politica, representacao-politica | eleicoes, ficha-limpa, moralidade, stf, supremo-tribunal-federal |
| 2671 | post | 2011-11-10 | O que leva pessoas às ruas | o-que-leva-pessoas-as-ruas | <https://profmatheus.com/2011/11/10/o-que-leva-pessoas-as-ruas/> | cidadania, corrupcao, democracia, participacao-politica, politica | diretas-ja, ditadura, eleicoes, inflacao, oposicao, regime-militar, ulysses-guimaraes |
| 2676 | post | 2011-11-11 | Só o Ministério não viu | so-o-ministerio-nao-viu | <https://profmatheus.com/2011/11/11/so-o-ministerio-nao-viu/> | corrupcao, politica | ministerio-publico, oscip, policia-federal |
| 2679 | post | 2011-11-11 | Lei da Ficha Limpa | lei-da-ficha-limpa | <https://profmatheus.com/2011/11/11/lei-da-ficha-limpa/> | cidadania, corrupcao, cultura, democracia, eleicoes, eleicoes-2012, participacao-politica, partidos-politicos, politica, reforma-politica | ficha-limpa, joaquim-barbosa, joaquim-roriz, luiz-fux, mcce, movimento-de-combate-a-corrupcao-eleitoral, stf, supremo-tribunal-federal |
| 2681 | post | 2011-11-15 | Até quando o preconceito (ou pré-conceito)? | ate-quando-o-preconceito-ou-pre-conceito | <https://profmatheus.com/2011/11/15/ate-quando-o-preconceito-ou-pre-conceito/> | cidadania, cultura, democracia, direitos-humanos, imoralidade | preconceito, racismo |
| 2694 | post | 2011-11-16 | A ocupação da Rocinha e as agendas simultâneas | a-ocupacao-da-rocinha-e-as-agendas-simultaneas | <https://profmatheus.com/2011/11/16/a-ocupacao-da-rocinha-e-as-agendas-simultaneas/> | cidadania, direitos-humanos, politica | corrupcao, favela, rio, rio-de-janeiro, rocinha |
| 2700 | post | 2011-11-16 | O debate da Rocinha | o-debate-da-rocinha | <https://profmatheus.com/2011/11/16/o-debate-da-rocinha/> | cidadania, direitos-humanos, politica | favela, rio, rio-de-janeiro, rocinha |
| 2703 | post | 2011-11-17 | O que é uma República? | o-que-e-uma-republica | <https://profmatheus.com/2011/11/17/o-que-e-uma-republica/> | cidadania, democracia, politica | historia, republica |
| 2706 | post | 2011-11-17 | Para pensar! | para-pensar | <https://profmatheus.com/2011/11/17/para-pensar/> | politica | consciencia |
| 2710 | post | 2011-11-18 | É realmente um "joão-bobo"... | e-realmente-um-joao-bobo | <https://profmatheus.com/2011/11/18/e-realmente-um-joao-bobo/> | politica | — |
| 2712 | post | 2011-11-18 | Revista Congresso em Foco | revista-congresso-em-foco | <https://profmatheus.com/2011/11/18/revista-congresso-em-foco/> | cidadania, cultura, democracia, politica | congresso-em-foco, jornalismo |
| 2724 | post | 2011-11-18 | Será que agora vai? | sera-que-agora-vai | <https://profmatheus.com/2011/11/18/sera-que-agora-vai/> | politica | — |
| 2729 | post | 2011-11-21 | Resumo do livro Os artigos federalistas | resumo-do-livro-os-artigos-federalistas | <https://profmatheus.com/2011/11/21/resumo-do-livro-os-artigos-federalistas/> | democracia, federalismo, participacao-politica, partidos-politicos, politica | estudo |
| 2732 | post | 2011-11-21 | Textos sobre Montesquieu e Tocqueville | textos-sobre-montesquieu-e-tocqueville | <https://profmatheus.com/2011/11/21/textos-sobre-montesquieu-e-tocqueville/> | cidadania, democracia, federalismo, participacao-politica, politica | estudo, montesquieu, tocqueville |
| 2737 | post | 2011-11-23 | Sobre a velhice... Da velha Europa | sobre-a-velhice-da-velha-europa | <https://profmatheus.com/2011/11/23/sobre-a-velhice-da-velha-europa/> | economia | brasil, china, crise, crise-economica, estados-unidos, eua, europa |
| 2739 | post | 2011-11-23 | Ótimo exemplo vindo do Rio de Janeiro | otimo-exemplo-vindo-do-rio-de-janeiro | <https://profmatheus.com/2011/11/23/otimo-exemplo-vindo-do-rio-de-janeiro/> | cidadania, eleicoes-2012, politica | alerj, ficha-limpa |
| 2742 | post | 2011-11-23 | Excessos do multipartidarismo | excessos-do-multipartidarismo | <https://profmatheus.com/2011/11/23/excessos-do-multipartidarismo/> | cidadania, democracia, participacao-politica, politica | partidos-politicos, redemocratizacao, reforma-politica, sistema-eleitoral, sistema-partidario, sistema-politico |
| 2744 | post | 2011-11-25 | Muito conhecimento e poucas ideias | muito-conhecimento-e-poucas-ideias | <https://profmatheus.com/2011/11/25/muito-conhecimento-e-poucas-ideias/> | corrupcao, democracia, participacao-politica, politica | conhecimento |
| 2746 | post | 2011-11-25 | Dilma poderia ser mais radical na faxina, diz ‘Economist’ | dilma-poderia-ser-mais-radical-na-faxina-diz-economist | <https://profmatheus.com/2011/11/25/dilma-poderia-ser-mais-radical-na-faxina-diz-economist/> | corrupcao, politica | dilma, dilma-rousseff, economist, redemocratizacao, the-economist |
| 2749 | post | 2011-11-25 | Material sobre Kant, Montesquieu, Tocqueville e Weber | material-sobre-kant-montesquieu-tocqueville-e-weber | <https://profmatheus.com/2011/11/25/material-sobre-kant-montesquieu-tocqueville-e-weber/> | democracia, liberalismo, politica | immanuel-kant, kant, max-weber, montesquieu, tocqueville, weber |
| 2755 | post | 2011-11-28 | Um país de mentira | um-pais-de-mentira | <https://profmatheus.com/2011/11/28/um-pais-de-mentira/> | cidadania, corrupcao, cultura, democracia, imoralidade, politica | dilma, dilma-rousseff, lula |
| 2759 | post | 2011-11-28 | EUA e UE exigem que Síria pare repressão e aceite observadores | eua-e-ue-exigem-que-siria-pare-repressao-e-aceite-observadores | <https://profmatheus.com/2011/11/28/eua-e-ue-exigem-que-siria-pare-repressao-e-aceite-observadores/> | democracia, relacoes-internacionais | direitos-humanos, estados-unidos, eua, libia, liga-arabe, onu, organizacao-das-nacoes-unidas, siria, ue, uniao-europeia |
| 2761 | post | 2011-11-28 | Um erro | um-erro | <https://profmatheus.com/2011/11/28/um-erro/> | corrupcao, democracia, politica | dilma, dilma-rousseff, lula |
| 2764 | post | 2011-11-29 | A grande perversão | a-grande-perversao | <https://profmatheus.com/2011/11/29/a-grande-perversao/> | cidadania, democracia, economia, historia, imoralidade, politica | banco-central-europeu, grecia, italia, karl-marx, marx, neoliberalismo |
| 2766 | post | 2011-11-29 | Ministros mais lentos deterioram desempenho do STF | ministros-mais-lentos-deterioram-desempenho-do-stf | <https://profmatheus.com/2011/11/29/ministros-mais-lentos-deterioram-desempenho-do-stf/> | politica | — |
| 2769 | post | 2011-12-01 | Dilma aposenta fantasias | dilma-aposenta-fantasias | <https://profmatheus.com/2011/12/01/dilma-aposenta-fantasias/> | corrupcao, politica | carlos-lupi, dilma, dilma-rousseff, lupi |
| 2771 | post | 2011-12-01 | Sonho tunisiano | sonho-tunisiano | <https://profmatheus.com/2011/12/01/sonho-tunisiano/> | democracia, politica | primavera-arabe, redemocratizacao, tunisia |
| 2774 | post | 2011-12-01 | Parece eterno | parece-eterno | <https://profmatheus.com/2011/12/01/parece-eterno/> | economia | — |
| 2776 | post | 2011-12-02 | Da falta de atenção das pessoas | da-falta-de-atencao-das-pessoas | <https://profmatheus.com/2011/12/02/da-falta-de-atencao-das-pessoas/> | politica | — |
| 2778 | post | 2011-12-03 | O ministro-fantasma | o-ministro-fantasma | <https://profmatheus.com/2011/12/03/o-ministro-fantasma/> | corrupcao, partidos-politicos, politica | carlos-lupi, dilma, dilma-rousseff, lupi |
| 2780 | post | 2011-12-04 | Dilma entra na história | dilma-entra-na-historia | <https://profmatheus.com/2011/12/04/dilma-entra-na-historia/> | corrupcao, midia, politica | carlos-lupi, dilma, dilma-rousseff, imoralidade, lula, lupi, moralidade |
| 2782 | post | 2011-12-05 | Reflexão da semana | reflexao-da-semana | <https://profmatheus.com/2011/12/05/reflexao-da-semana/> | participacao-politica, politica | — |
| 2786 | post | 2011-12-05 | Despertar a dimensão xamânica | despertar-a-dimensao-xamanica | <https://profmatheus.com/2011/12/05/despertar-a-dimensao-xamanica/> | cultura, politica | sustentabilidade |
| 2791 | post | 2011-12-05 | A oposição na sociedade | a-oposicao-na-sociedade | <https://profmatheus.com/2011/12/05/a-oposicao-na-sociedade/> | democracia, midia, participacao-politica, politica | grupos-de-pressao, lula, oposicao, partidos-politicos, pt |
| 2794 | post | 2011-12-07 | Senado aprova texto do novo Código Florestal | senado-aprova-texto-do-novo-codigo-florestal | <https://profmatheus.com/2011/12/07/senado-aprova-texto-do-novo-codigo-florestal/> | politica | codigo-florestal, senado-federal |
| 2796 | post | 2011-12-07 | Investimentos na geladeira | investimentos-na-geladeira | <https://profmatheus.com/2011/12/07/investimentos-na-geladeira/> | economia | ipi |
| 2798 | post | 2011-12-08 | Região inquieta | regiao-inquieta | <https://profmatheus.com/2011/12/08/regiao-inquieta/> | democracia, participacao-politica, partidos-politicos, politica | egito, eleicoes, estados-unidos, eua, israel, marrocos, tunisia |
| 2801 | post | 2011-12-10 | Universos paralelos | universos-paralelos | <https://profmatheus.com/2011/12/10/universos-paralelos/> | politica | corrupcao, meio-ambiente |
| 2803 | post | 2011-12-10 | Europa não dorme | europa-nao-dorme | <https://profmatheus.com/2011/12/10/europa-nao-dorme/> | cultura, economia, politica | europa, meio-ambiente |
| 2805 | post | 2011-12-13 | O que é lobby? | o-que-e-lobby | <https://profmatheus.com/2011/12/13/o-que-e-lobby/> | corrupcao, democracia, politica | aecio, aecio-neves, antonio-palocci, dilma, dilma-rousseff, fernando-henrique-cardoso, fernando-pimentel, fhc, palocci, pimentel, psdb, pt |
| 2811 | post | 2011-12-13 | Como mensurar tamanha cara de pau? | como-mensurar-tamanha-cara-de-pau | <https://profmatheus.com/2011/12/13/como-mensurar-tamanha-cara-de-pau/> | direitos-humanos, imoralidade, politica | ditadura |
| 2808 | post | 2011-12-13 | Tortura em branco e preto, tempos de noite e névoa | tortura-em-branco-e-preto-tempos-de-noite-e-nevoa | <https://profmatheus.com/2011/12/13/tortura-em-branco-e-preto-tempos-de-noite-e-nevoa/> | cidadania, democracia, direitos-humanos, historia, imoralidade, politica | ditadura, ditadura-militar-argentina, militares, redemocratizacao, regime-militar |
| 2813 | post | 2011-12-14 | O dilema das lealdades políticas | o-dilema-das-lealdades-politicas | <https://profmatheus.com/2011/12/14/o-dilema-das-lealdades-politicas/> | politica | partidos-politicos |
| 2816 | post | 2011-12-15 | Confissão | confissao | <https://profmatheus.com/2011/12/15/confissao/> | economia, politica | copa, copa-2014, fifa, futebol |
| 2819 | post | 2011-12-15 | Dê sua opinião! | de-sua-opiniao | <https://profmatheus.com/2011/12/15/de-sua-opiniao/> | politica | ficha-limpa, jader-barbalho, stf, supremo-tribunal-federal |
| 2822 | post | 2011-12-16 | Belo Monte: mentiras sinceras interessam | belo-monte-mentiras-sinceras-interessam | <https://profmatheus.com/2011/12/16/belo-monte-mentiras-sinceras-interessam/> | cultura, meio-ambiente, politica | belo-monte, midia |
| 2825 | post | 2011-12-17 | Para pensar | para-pensar-2 | <https://profmatheus.com/2011/12/17/para-pensar-2/> | democracia | deus, fe, liberdade |
| 2827 | post | 2011-12-21 | A Popularidade de Dilma | a-popularidade-de-dilma | <https://profmatheus.com/2011/12/21/a-popularidade-de-dilma/> | politica | dilma, dilma-rousseff, ibope, pesquisas-eleitorais, popularidade |
| 2830 | post | 2011-12-23 | A crise da Justiça se agrava | a-crise-da-justica-se-agrava | <https://profmatheus.com/2011/12/23/a-crise-da-justica-se-agrava/> | democracia, direito, imoralidade, politica | stf, supremo-tribunal-federal |
| 2833 | post | 2011-12-24 | Um ano inusitado | um-ano-inusitado | <https://profmatheus.com/2011/12/24/um-ano-inusitado/> | corrupcao, direito, imoralidade, politica | stf, supremo-tribunal-federal |
| 2837 | post | 2011-12-25 | Feliz Natal! | feliz-natal | <https://profmatheus.com/2011/12/25/feliz-natal/> | religiao | natal |
| 2841 | post | 2011-12-26 | Brasil x EUA: afastamento gradual | brasil-x-eua-afastamento-gradual | <https://profmatheus.com/2011/12/26/brasil-x-eua-afastamento-gradual/> | historia, politica, politica-externa, relacoes-internacionais | estados-unidos, eua |
| 2845 | post | 2011-12-28 | Brasil é o sexto | brasil-e-o-sexto | <https://profmatheus.com/2011/12/28/brasil-e-o-sexto/> | cidadania, economia, politica | idh, indice-de-desenvolvimento-humano, pib, produto-interno-bruto |
| 2851 | post | 2012-01-08 | Os números de 2011 | os-numeros-de-2011 | <https://profmatheus.com/2012/01/08/os-numeros-de-2011/> | politica | 2011, ano, blog, estatistica, sydney-opera-house |
| 2855 | post | 2012-01-10 | O que eh genocidio? | o-que-eh-genocidio | <https://profmatheus.com/2012/01/10/o-que-eh-genocidio/> | historia | direitos-humanos, genocidio |
| 2860 | post | 2012-01-11 | A "cara" da liberdade | a-cara-da-liberdade | <https://profmatheus.com/2012/01/11/a-cara-da-liberdade/> | cultura, democracia, historia | estados-unidos, eua, liberdade |
| 2872 | post | 2012-01-19 | Liberdade na internet (?) | liberdade-na-internet | <https://profmatheus.com/2012/01/19/liberdade-na-internet/> | cidadania, cultura, democracia, participacao-politica | censura, empresas-de-internet, estados-unidos, eua, political-insight |
| 2873 | post | 2012-02-01 | Absurdos do Brasil | absurdos-do-brasil | <https://profmatheus.com/2012/02/01/absurdos-do-brasil/> | cultura | absurdo, brasil, concursos |
| 2875 | post | 2012-02-04 | Luzes sobre o Judiciário | luzes-sobre-o-judiciario | <https://profmatheus.com/2012/02/04/luzes-sobre-o-judiciario/> | politica | cnj, stf, supremo-tribunal-federal |
| 2879 | post | 2012-02-04 | Absurdos do Brasil (2) | absurdos-do-brasil-2 | <https://profmatheus.com/2012/02/04/absurdos-do-brasil-2/> | cultura | absurdo, brasil, concursos |
| 2883 | post | 2012-02-07 | A prioridade é o cumprimento da lei | a-prioridade-e-o-cumprimento-da-lei | <https://profmatheus.com/2012/02/07/a-prioridade-e-o-cumprimento-da-lei/> | cultura | companhia-aerea, direito-do-consumidor |
| 2885 | post | 2012-02-08 | Após Minnesota e Missouri, Santorum também ganha prévias no Colorado | apos-minnesota-e-missouri-santorum-tambem-ganha-previas-no-colorado | <https://profmatheus.com/2012/02/08/apos-minnesota-e-missouri-santorum-tambem-ganha-previas-no-colorado/> | cidadania, democracia, federalismo | barack-obama, eleicoes, estados-unidos, eua, newt-gingrich, rick-santorum, ron-paul, sistema-eleitoral, sistema-partidario |
| 2890 | post | 2012-02-09 | Para reflexão | para-reflexao | <https://profmatheus.com/2012/02/09/para-reflexao/> | cidadania, cultura | ditadura |
| 2895 | post | 2012-02-13 | E como mentem! | e-como-mentem | <https://profmatheus.com/2012/02/13/e-como-mentem/> | corrupcao, democracia | — |
| 2898 | post | 2012-02-13 | Advogada liga Toffoli e Gilberto Carvalho a máfia do DF | advogada-liga-toffoli-e-gilberto-carvalho-a-mafia-do-df | <https://profmatheus.com/2012/02/13/advogada-liga-toffoli-e-gilberto-carvalho-a-mafia-do-df/> | corrupcao | distrito-federal, durval-barbosa, jose-roberto-arruda, ministerio-publico, policia-federal |
| 2901 | post | 2012-02-14 | Para onde irão os indignados e os 'occupiers'? | para-onde-irao-os-indignados-e-os-occupiers | <https://profmatheus.com/2012/02/14/para-onde-irao-os-indignados-e-os-occupiers/> | democracia, economia, imoralidade | corrupcao, facebook, redes-sociais, twitter |
| 2904 | post | 2012-02-14 | Guerra e paz | guerra-e-paz | <https://profmatheus.com/2012/02/14/guerra-e-paz/> | politica | guerra, paz |
| 2907 | post | 2012-02-15 | Justiça absolve Daniel Dantas e mais 10 em processo por espionagem | justica-absolve-daniel-dantas-e-mais-10-em-processo-por-espionagem | <https://profmatheus.com/2012/02/15/justica-absolve-daniel-dantas-e-mais-10-em-processo-por-espionagem/> | corrupcao | daniel-dantas, policia-federal |
| 2909 | post | 2012-02-16 | CCJ aprova Estatuto da Juventude depois de polêmica sobre confecção de carteira estudantil | ccj-aprova-estatuto-da-juventude-depois-de-polemica-sobre-confeccao-de-carteira-estudantil | <https://profmatheus.com/2012/02/16/ccj-aprova-estatuto-da-juventude-depois-de-polemica-sobre-confeccao-de-carteira-estudantil/> | politica | juventude |
| 2912 | post | 2012-02-17 | Dilma Rousseff deveria adotar a Ficha Limpa na escolha de autoridades, diz Pedro Simon | dilma-rousseff-deveria-adotar-a-ficha-limpa-na-escolha-de-autoridades-diz-pedro-simon | <https://profmatheus.com/2012/02/17/dilma-rousseff-deveria-adotar-a-ficha-limpa-na-escolha-de-autoridades-diz-pedro-simon/> | politica | — |
| 2914 | post | 2012-02-17 | Em nota, Joaquim Roriz diz que ficha limpa é 'injusta e violentadora' | em-nota-joaquim-roriz-diz-que-ficha-limpa-e-injusta-e-violentadora | <https://profmatheus.com/2012/02/17/em-nota-joaquim-roriz-diz-que-ficha-limpa-e-injusta-e-violentadora/> | cidadania, corrupcao, democracia, imoralidade | ficha-limpa, joaquim-roriz, roriz, stf, supremo-tribunal-federal |
| 2916 | post | 2012-02-26 | Tempos de diálogo e pragmatismo | tempos-de-dialogo-e-pragmatismo | <https://profmatheus.com/2012/02/26/tempos-de-dialogo-e-pragmatismo/> | eleicoes-2012, politica | campanha-eleitoral, eleicoes, gilberto-kassab, social-democracia |
| 2919 | post | 2012-02-27 | Odeio-te, meu amor | odeio-te-meu-amor | <https://profmatheus.com/2012/02/27/odeio-te-meu-amor/> | eleicoes-2012, politica | aecio, aecio-neves, alckmin, geraldo-alckmin, gilberto-kassab, jose-serra, kassab, psdb, serra |
| 2921 | post | 2012-02-27 | Serra confirma no Twitter que quer disputar Prefeitura de SP | serra-confirma-no-twitter-que-quer-disputar-prefeitura-de-sp | <https://profmatheus.com/2012/02/27/serra-confirma-no-twitter-que-quer-disputar-prefeitura-de-sp/> | eleicoes-2012, politica | alckmin, geraldo-alckmin, gilberto-kassab, jose-serra, kassab, psd, psdb, serra |
| 2923 | post | 2012-02-27 | O Partido da Sinceridade | o-partido-da-sinceridade | <https://profmatheus.com/2012/02/27/o-partido-da-sinceridade/> | eleicoes-2012, participacao-politica, politica | — |
| 2927 | post | 2012-02-28 | A nova face dos vereadores | a-nova-face-dos-vereadores | <https://profmatheus.com/2012/02/28/a-nova-face-dos-vereadores/> | eleicoes-2012, participacao-politica, partidos-politicos, politica | eleicoes |
| 2934 | post | 2012-02-28 | Serra pode ganhar sem sustos a eleição de 2012 | serra-pode-ganhar-sem-sustos-a-eleicao-de-2012 | <https://profmatheus.com/2012/02/28/serra-pode-ganhar-sem-sustos-a-eleicao-de-2012/> | eleicoes-2012 | jose-serra, serra |
| 2936 | post | 2012-02-28 | Novo fôlego | novo-folego | <https://profmatheus.com/2012/02/28/novo-folego/> | eleicoes, eleicoes-2012, participacao-politica, partidos-politicos, politica | jose-serra, lula, psd, psdb, pt, sao-paulo, serra |
| 2938 | post | 2012-02-29 | Justiça brasileira (?) | justica-brasileira | <https://profmatheus.com/2012/02/29/justica-brasileira/> | cidadania, imoralidade | stj, superior-tribunal-de-justica |
| 2942 | post | 2012-02-29 | ‘Não tenho medo dos maus juízes, mas do silêncio dos bons juízes’ | nao-tenho-medo-dos-maus-juizes-mas-do-silencio-dos-bons-juizes | <https://profmatheus.com/2012/02/29/nao-tenho-medo-dos-maus-juizes-mas-do-silencio-dos-bons-juizes/> | cidadania, corrupcao, direito | cnj, comissao-de-constituicao-e-justica, conselho-nacional-de-justica, stf, supremo-tribunal-federal |
| 2944 | post | 2012-02-29 | Liberdade de imprensa | liberdade-de-imprensa | <https://profmatheus.com/2012/02/29/liberdade-de-imprensa/> | autoritarismo, cidadania, democracia | censura, ditadura, hugo-chavez, imprensa, liberdade, venezuela |
| 2946 | post | 2012-03-01 | De Volta ao Passado | de-volta-ao-passado | <https://profmatheus.com/2012/03/01/de-volta-ao-passado/> | eleicoes-2012, participacao-politica, partidos-politicos, politica | jose-serra, psdb, sao-paulo, serra |
| 2948 | post | 2012-03-01 | A desinformação do protesto social | a-desinformacao-do-protesto-social | <https://profmatheus.com/2012/03/01/a-desinformacao-do-protesto-social/> | cidadania, democracia, midia, participacao-politica, politica | protesto-social |
| 2950 | post | 2012-03-01 | As águas de março | as-aguas-de-marco | <https://profmatheus.com/2012/03/01/as-aguas-de-marco/> | democracia, participacao-politica, politica | brasilia, manifestacoes |
| 2954 | post | 2012-03-06 | 'Cenário não é bom', avisa Temer sobre aliança PT-PMDB | cenario-nao-e-bom-avisa-temer-sobre-alianca-pt-pmdb | <https://profmatheus.com/2012/03/06/cenario-nao-e-bom-avisa-temer-sobre-alianca-pt-pmdb/> | partidos-politicos | pmdb, pt |
| 2956 | post | 2012-03-06 | Dificuldades | dificuldades | <https://profmatheus.com/2012/03/06/dificuldades/> | democracia, eleicoes-2012, participacao-politica, politica | eleicoes, jose-serra, pt, serra |
| 2959 | post | 2012-03-07 | Depois da ficha limpa, o jogo limpo | depois-da-ficha-limpa-o-jogo-limpo | <https://profmatheus.com/2012/03/07/depois-da-ficha-limpa-o-jogo-limpo/> | participacao-politica, politica, representacao-politica | candidato, eleicoes, eleicoes-2012, ficha-limpa, tribunal-superior-eleitoral, tse |
| 2961 | post | 2012-03-07 | Está na hora de se mexer | esta-na-hora-de-se-mexer | <https://profmatheus.com/2012/03/07/esta-na-hora-de-se-mexer/> | cidadania, democracia, eleicoes-2012, participacao-politica, politica, representacao-politica | eleicoes, partidos-politicos |
| 2964 | post | 2012-03-12 | Razão, emoção e polarização | razao-emocao-e-polarizacao | <https://profmatheus.com/2012/03/12/razao-emocao-e-polarizacao/> | democracia, eleicoes-2012, partidos-politicos, politica | campanha-eleitoral, marketing-eleitoral |
| 2966 | post | 2012-03-12 | Segurança jurídica | seguranca-juridica | <https://profmatheus.com/2012/03/12/seguranca-juridica/> | direito, politica | congresso-nacional, constituicao, medida-provisoria, stf, supremo-tribunal-federal |
| 2970 | post | 2012-03-14 | Tensões democráticas | tensoes-democraticas | <https://profmatheus.com/2012/03/14/tensoes-democraticas/> | democracia, politica | executivo, judiciario, legislativo, poder-executivo, poder-judiciario, poder-legislativo, sarney, supremo-tribunal-federal |
| 2974 | post | 2012-03-14 | 100 milhões | 100-milhoes | <https://profmatheus.com/2012/03/14/100-milhoes/> | direitos-humanos, politica | internet, kony, midia |
| 2977 | post | 2012-03-14 | Serra minimiza importância de debate com Aníbal e Tripoli antes das prévias | serra-minimiza-importancia-de-debate-com-anibal-e-tripoli-antes-das-previas | <https://profmatheus.com/2012/03/14/serra-minimiza-importancia-de-debate-com-anibal-e-tripoli-antes-das-previas/> | democracia, partidos-politicos, politica | eleicoes-2012, estados-unidos, eua, jose-serra, previas-electoras, psdb, serra |
| 2979 | post | 2012-03-15 | Reinventando a democracia | reinventando-a-democracia | <https://profmatheus.com/2012/03/15/reinventando-a-democracia/> | democracia, participacao-politica, politica | america-latina, brasil |
| 2982 | post | 2012-03-15 | Agenda de grupo farmacêutico põe Agnelo Queiroz sob nova suspeita | agenda-de-grupo-farmaceutico-poe-agnelo-queiroz-sob-nova-suspeita | <https://profmatheus.com/2012/03/15/agenda-de-grupo-farmaceutico-poe-agnelo-queiroz-sob-nova-suspeita/> | corrupcao, politica | agnelo-queiroz, distrito-federal, governo-do-distrito-federal |
| 2984 | post | 2012-03-20 | Inesperado cenário para o governo Dilma | inesperado-cenario-para-o-governo-dilma | <https://profmatheus.com/2012/03/20/inesperado-cenario-para-o-governo-dilma/> | politica | dilma, dilma-rousseff, etica, sarney |
| 2987 | post | 2012-03-20 | A OAB contra o lobby no Judiciário | a-oab-contra-o-lobby-no-judiciario | <https://profmatheus.com/2012/03/20/a-oab-contra-o-lobby-no-judiciario/> | direito, politica | judiciario, oab, ordem-dos-advogados-do-brasil, poder-judiciario |
| 2992 | post | 2012-04-02 | Gente que faz democracia | gente-que-faz-democracia | <https://profmatheus.com/2012/04/02/gente-que-faz-democracia/> | democracia, politica | estado-democratico, oscs, sociedade-civil |
| 2996 | post | 2012-04-02 | Aceitação de práticas de corrupção como ‘fatos da vida’ deforma o país | aceitacao-de-praticas-de-corrupcao-como-fatos-da-vida-deforma-o-pais | <https://profmatheus.com/2012/04/02/aceitacao-de-praticas-de-corrupcao-como-fatos-da-vida-deforma-o-pais/> | corrupcao, cultura, politica | clentelismo, patrimonialismo |
| 2999 | post | 2012-04-02 | Hegemonia, de quem e de quê? | hegemonia-de-quem-e-de-que | <https://profmatheus.com/2012/04/02/hegemonia-de-quem-e-de-que/> | cultura, democracia, politica | gramsci, hegemonia, ideologia |
| 3002 | post | 2012-04-02 | A Comissão da Verdade contra as mentiras | a-comissao-da-verdade-contra-as-mentiras | <https://profmatheus.com/2012/04/02/a-comissao-da-verdade-contra-as-mentiras/> | democracia, politica | ditadura |
| 3004 | post | 2012-04-02 | Crise Política e Eleição | crise-politica-e-eleicao | <https://profmatheus.com/2012/04/02/crise-politica-e-eleicao/> | politica | democracia, partidos-politicos, sistema-partidario, sistema-politico |
| 3006 | post | 2012-04-02 | Negociar é preciso | negociar-e-preciso | <https://profmatheus.com/2012/04/02/negociar-e-preciso/> | democracia, historia, participacao-politica, politica, representacao-politica | executivo, legislativo, partidos-politicos, poder-executivo, poder-legislativo, sistema-eleitoral, sistema-partidario, sistema-politico |
| 3009 | post | 2012-04-12 | O que o PT quer com a CPI do Cachoeira | o-que-o-pt-quer-com-a-cpi-do-cachoeira | <https://profmatheus.com/2012/04/12/o-que-o-pt-quer-com-a-cpi-do-cachoeira/> | corrupcao, partidos-politicos, politica | cpi, dem, lula, mensalao, pt |
| 3011 | post | 2012-04-12 | ‘Provarei que sou inocente’, diz Demóstenes Torres | provarei-que-sou-inocente-diz-demostenes-torres | <https://profmatheus.com/2012/04/12/provarei-que-sou-inocente-diz-demostenes-torres/> | corrupcao, imoralidade, partidos-politicos, politica | conselho-de-etica, dem |
| 3014 | post | 2012-04-18 | Em quem doer | em-quem-doer | <https://profmatheus.com/2012/04/18/em-quem-doer/> | corrupcao, politica | comissao-parlamentar-de-inquerito, congresso-nacional, cpi, dilma, dilma-rousseff, estados-unidos, eua, lula, pt |
| 3016 | post | 2012-04-23 | CPI do Cachoeira sai do papel | cpi-do-cachoeira-sai-do-papel | <https://profmatheus.com/2012/04/23/cpi-do-cachoeira-sai-do-papel/> | politica | comissao-parlamentar-de-inquerito, cpi |
| 3018 | post | 2012-04-24 | Dilma continua a presidência imperial de Lula | dilma-continua-a-presidencia-imperial-de-lula | <https://profmatheus.com/2012/04/24/dilma-continua-a-presidencia-imperial-de-lula/> | cidadania, democracia, direito, politica | comissao-parlamentar-de-inquerito, cpi, dilma, dilma-rousseff, executivo, judiciario, legislativo, lula, poder-executivo, poder-judiciario, poder-legislativo, stf, supremo-tribunal-federal |
| 3021 | post | 2012-04-24 | Crimes contra corrupção: Brasil segue tendência mundial | crimes-contra-corrupcao-brasil-segue-tendencia-mundial | <https://profmatheus.com/2012/04/24/crimes-contra-corrupcao-brasil-segue-tendencia-mundial/> | corrupcao, democracia, direito | — |
| 3023 | post | 2012-04-24 | Comissão aprova criminalização do enriquecimento ilícito | comissao-aprova-criminalizacao-do-enriquecimento-ilicito | <https://profmatheus.com/2012/04/24/comissao-aprova-criminalizacao-do-enriquecimento-ilicito/> | corrupcao, democracia, direito | — |
| 3036 | post | 2012-05-07 | Vídeos sobre partidos políticos, sistemas eleitorais e formas de governo | videos-sobre-partidos-politicos-sistemas-eleitorais-e-formas-de-governo | <https://profmatheus.com/2012/05/07/videos-sobre-partidos-politicos-sistemas-eleitorais-e-formas-de-governo/> | democracia, eleicoes, historia, liberalismo, midia, participacao-politica, politica | forma-de-governo, parlamentarismo, partidos-politicos, presidencialismo, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-politico, sistema-proporcional |
| 3037 | post | 2012-05-08 | Aproximação de tucanos à candidatura petista é natural, afirma Haddad | aproximacao-de-tucanos-a-candidatura-petista-e-natural-afirma-haddad | <https://profmatheus.com/2012/05/08/aproximacao-de-tucanos-a-candidatura-petista-e-natural-afirma-haddad/> | democracia, eleicoes, eleicoes-2014, partidos-politicos, politica | disciplina-partidaria, eleicoes-2012, jose-serra, pmdb, psdb, pt, sistema-partidario |
| 163685 | post | 2012-05-09 | Absurdos sigilos de uma CPMI | absurdos-sigilos-de-uma-cpmi | <https://profmatheus.com/2012/05/09/absurdos-sigilos-de-uma-cpmi/> | corrupcao, democracia, direito, imoralidade, participacao-politica, partidos-politicos, politica | brasil, comissao-parlamentar-de-inquerito, cpi, governo, oposicao |
| 163686 | post | 2012-05-10 | Do limão e da limonada | do-limao-e-da-limonada | <https://profmatheus.com/2012/05/10/do-limao-e-da-limonada/> | politica | dilma, dilma-rousseff, lula |
| 163687 | post | 2012-05-11 | Os cofres públicos a perigo | os-cofres-publicos-a-perigo | <https://profmatheus.com/2012/05/11/os-cofres-publicos-a-perigo/> | cidadania, corrupcao | — |
| 163688 | post | 2012-05-11 | Supremo blinda procurador-geral e ministros criticam convocação por CPI | supremo-blinda-procurador-geral-e-ministros-criticam-convocacao-por-cpi | <https://profmatheus.com/2012/05/11/supremo-blinda-procurador-geral-e-ministros-criticam-convocacao-por-cpi/> | corrupcao, direito, politica | cpi, stf, supremo-tribunal-federal |
| 163689 | post | 2012-05-14 | Comissão da Verdade: entidades elogiam escolha dos nomes | comissao-da-verdade-entidades-elogiam-escolha-dos-nomes | <https://profmatheus.com/2012/05/14/comissao-da-verdade-entidades-elogiam-escolha-dos-nomes/> | cidadania, democracia, direito, direitos-humanos, historia, politica | comissao-da-verdade, ditadura, ditadura-militar |
| 163690 | post | 2012-05-14 | Dilma instala Comissão da Verdade; veja como órgão atuará | dilma-instala-comissao-da-verdade-veja-como-orgao-atuara | <https://profmatheus.com/2012/05/14/dilma-instala-comissao-da-verdade-veja-como-orgao-atuara/> | cidadania, democracia, direito, direitos-humanos, historia, politica | comissao-da-verdade, ditadura, ditadura-militar |
| 163691 | post | 2012-05-14 | Do esquecimento - ou como coisas sérias se tornam "engraçadas" | do-esquecimento-ou-como-coisas-serias-se-tornam-engracadas | <https://profmatheus.com/2012/05/14/do-esquecimento-ou-como-coisas-serias-se-tornam-engracadas/> | cultura, direitos-humanos, historia, imoralidade, midia, politica | adolf-hitler, alemanha, facebook, hitler, holocausto, nazismo |
| 163692 | post | 2012-05-15 | Para onde vai a CPI do Cachoeira | para-onde-vai-a-cpi-do-cachoeira | <https://profmatheus.com/2012/05/15/para-onde-vai-a-cpi-do-cachoeira/> | corrupcao, cultura, democracia, direito, imoralidade, midia, politica | cpi, debate |
| 163693 | post | 2012-05-16 | EUA podem ajudar Brasil a abrir 'caixa de Pandora' do regime militar | eua-podem-ajudar-brasil-a-abrir-caixa-de-pandora-do-regime-militar | <https://profmatheus.com/2012/05/16/eua-podem-ajudar-brasil-a-abrir-caixa-de-pandora-do-regime-militar/> | autoritarismo, cidadania, democracia, direito, direitos-humanos, historia, imoralidade, participacao-politica, politica | arquivo-nacional, brasil, caixa-de-pandora, comissao-da-verdade, ditadura-militar, estados-unidos, eua, national-security-archive, peter-kornbluh, regime-militar |
| 163694 | post | 2012-05-16 | Anistia não impediu punições de militares na América Latina | anistia-nao-impediu-punicoes-de-militares-na-america-latina | <https://profmatheus.com/2012/05/16/anistia-nao-impediu-punicoes-de-militares-na-america-latina/> | autoritarismo, democracia, direito, direitos-humanos, historia, politica | brasil, comissao-da-verdade, ditadura-militar |
| 163695 | post | 2012-05-18 | Questionamento da atuação dos bancos | questionamento-da-atuacao-dos-bancos | <https://profmatheus.com/2012/05/18/questionamento-da-atuacao-dos-bancos/> | economia, imoralidade, politica | bancos |
| 163696 | post | 2012-05-21 | Professor: ainda o pior salário | professor-ainda-o-pior-salario | <https://profmatheus.com/2012/05/21/professor-ainda-o-pior-salario/> | cidadania, politica | educacao |
| 163697 | post | 2012-05-21 | Quando vamos moralizar o Poder? | quando-vamos-moralizar-o-poder | <https://profmatheus.com/2012/05/21/quando-vamos-moralizar-o-poder/> | cidadania, corrupcao, cultura, democracia, direito, politica | franca, moralidade |
| 163698 | post | 2012-05-21 | A nova ordem e a força social | 3089-2 | <https://profmatheus.com/2012/05/21/3089-2/> | cidadania, corrupcao, cultura, democracia, direito, historia, politica | brasil, direitos-humanos, maquiavel |
| 163699 | post | 2012-05-23 | Cachoeira, obediente, emudeceu | cachoeira-obediente-emudeceu | <https://profmatheus.com/2012/05/23/cachoeira-obediente-emudeceu/> | corrupcao, democracia, direito, imoralidade, politica | camara-dos-deputados, carlinhos-cachoeira, comissao-parlamentar-de-inquerito, cpi, partidos-politicos, senado-federal |
| 3098 | post | 2012-05-23 | O silêncio de Cachoeira e seus efeitos | o-silencio-de-cachoeira-e-seus-efeitos | <https://profmatheus.com/2012/05/23/o-silencio-de-cachoeira-e-seus-efeitos/> | corrupcao, democracia, direito, imoralidade, politica | carlinhos-cachoeira, comissao-parlamentar-de-inquerito, cpi |
| 163700 | post | 2012-05-24 | O ‘Julgamento do Século’ | o-julgamento-do-seculo | <https://profmatheus.com/2012/05/24/o-julgamento-do-seculo/> | corrupcao, democracia, direito, oposicao, partidos-politicos, politica | mensalao, midia, stf, supremo-tribunal-federal |
| 163701 | post | 2012-05-24 | Rir para não chorar | rir-para-nao-chorar | <https://profmatheus.com/2012/05/24/rir-para-nao-chorar/> | corrupcao, politica | — |
| 3109 | post | 2012-05-25 | Cachoeira e as coisas da vida | cachoeira-e-as-coisas-da-vida | <https://profmatheus.com/2012/05/25/cachoeira-e-as-coisas-da-vida/> | corrupcao, politica | carlinhos-cachoeira, comissao-parlamentar-de-inquerito, cpi |
| 3112 | post | 2012-05-27 | A maldição do país sem foco | a-maldicao-do-pais-sem-foco | <https://profmatheus.com/2012/05/27/a-maldicao-do-pais-sem-foco/> | democracia, politica | corrupcao, meio-ambiente, rio20 |
| 3117 | post | 2012-06-03 | A banca afunda a Europa | a-banca-afunda-a-europa | <https://profmatheus.com/2012/06/03/a-banca-afunda-a-europa/> | democracia, politica | crise-economica, espanha, europa, grecia, portugal, social-democracia |
| 3122 | post | 2012-06-04 | Efeito colateral | efeito-colateral | <https://profmatheus.com/2012/06/04/efeito-colateral/> | corrupcao, democracia, partidos-politicos, politica | comissao-parlamentar-de-inquerito, cpi, lula |
| 3124 | post | 2012-06-06 | A importância que o mensalão merece | a-importancia-que-o-mensalao-merece | <https://profmatheus.com/2012/06/06/a-importancia-que-o-mensalao-merece/> | corrupcao, politica | mensalao |
| 3126 | post | 2012-06-06 | Lula fez propaganda de Haddad? E Serra, não fez dele próprio? | lula-fez-propaganda-de-haddad-e-serra-nao-fez-dele-proprio | <https://profmatheus.com/2012/06/06/lula-fez-propaganda-de-haddad-e-serra-nao-fez-dele-proprio/> | corrupcao, partidos-politicos, politica | eleicoes-2012, propaganda-eleitoral |
| 3131 | post | 2012-06-08 | Slides sobre nazismo | slides-sobre-nazismo | <https://profmatheus.com/2012/06/08/slides-sobre-nazismo/> | direitos-humanos | nazismo |
| 3133 | post | 2012-06-17 | "As marcas da tortura sou eu" | as-marcas-da-tortura-sou-eu | <https://profmatheus.com/2012/06/17/as-marcas-da-tortura-sou-eu/> | autoritarismo, cidadania, cultura, democracia, direito, historia, imoralidade, participacao-politica, politica | dilma, dilma-rousseff, direitos-humanos, ditadura, ditadura-militar |
| 3135 | post | 2012-07-01 | Justiça para Platão | justica-para-platao | <https://profmatheus.com/2012/07/01/justica-para-platao/> | direito, historia | justica, platao |
| 3139 | post | 2012-08-06 | Retornando... | retornando-2 | <https://profmatheus.com/2012/08/06/retornando-2/> | cidadania, politica | direito, educacao, ensino, formacao-pedadogica |
| 3148 | post | 2012-08-17 | Mecanismos subjetivos de dominação | mecanismos-subjetivos-de-dominacao | <https://profmatheus.com/2012/08/17/mecanismos-subjetivos-de-dominacao/> | cultura, patrimonialismo, politica | dominacao |
| 3154 | post | 2012-08-20 | Esclarecimentos sobre o voto nulo | esclarecimentos-sobre-o-voto-nulo | <https://profmatheus.com/2012/08/20/esclarecimentos-sobre-o-voto-nulo/> | cidadania, cultura, direito, participacao-politica, politica | codigo-eleitoral, constituicao, direito-eleitoral, eleicoes, eleicoes-2012, eleitorado, justica-eleitoral, legislacao-eleitoral, nulidade, sistema-eleitoral, sufragio-eleitoral, tribunal-superior-eleitoral, voto-anulavel, voto-nulo, votos |
| 3160 | post | 2012-08-22 | Esclarecimentos sobre o voto em branco | esclarecimentos-sobre-o-voto-em-branco | <https://profmatheus.com/2012/08/22/esclarecimentos-sobre-o-voto-em-branco/> | cidadania, cultura, direito, participacao-politica, politica | codigo-eleitoral, constituicao, direito-eleitoral, eleicoes, eleicoes-2012, eleitorado, justica-eleitoral, legislacao-eleitoral, sistema-eleitoral, sufragio-eleitoral, tribunal-superior-eleitoral, voto-em-branco, voto-nulo, votos |
| 3163 | post | 2012-08-26 | Nova enquete | nova-enquete | <https://profmatheus.com/2012/08/26/nova-enquete/> | politica | enquete, facebook, mensalao, supremo-tribunal-federal |
| 3167 | post | 2012-08-29 | Esclarecimentos sobre o sistema eleitoral majoritário | esclarecimentos-sobre-o-sistema-eleitoral-majoritario | <https://profmatheus.com/2012/08/29/esclarecimentos-sobre-o-sistema-eleitoral-majoritario/> | cidadania, cultura, direito, participacao-politica, politica, representacao-politica | codigo-eleitoral, constituicao, direito-eleitoral, eleicoes, eleicoes-2012, eleitorado, justica-eleitoral, legislacao-eleitoral, sistema-eleitoral, sistema-majoritario, sufragio-eleitoral, tribunal-superior-eleitoral |
| 3169 | post | 2012-09-10 | Esclarecimentos sobre o voto proporcional (1ª parte) | esclarecimentos-sobre-o-voto-proporcional-1a-parte | <https://profmatheus.com/2012/09/10/esclarecimentos-sobre-o-voto-proporcional-1a-parte/> | cidadania, cultura, direito, participacao-politica, partidos-politicos, politica, representacao-politica | codigo-eleitoral, constituicao, direito-eleitoral, eleicoes, eleicoes-2012, eleitorado, justica-eleitoral, legislacao-eleitoral, sistema-eleitoral, sistema-proporcional, sufragio-eleitoral, tribunal-superior-eleitoral |
| 3171 | post | 2012-09-13 | Esclarecimentos sobre o voto proporcional (2ª parte) | esclarecimentos-sobre-o-voto-proporcional-2a-parte | <https://profmatheus.com/2012/09/13/esclarecimentos-sobre-o-voto-proporcional-2a-parte/> | cidadania, cultura, democracia, direito, eleicoes-2012, participacao-politica, partidos-politicos, politica, representacao-politica | codigo-eleitoral, constituicao, direito-eleitoral, eleicoes, eleitorado, justica-eleitoral, legislacao-eleitoral, sistema-eleitoral, sistema-proporcional, sufragio-eleitoral, tribunal-superior-eleitoral |
| 3174 | post | 2012-10-06 | Proposta de voto distrital para vereadores aguarda definição do Senado | proposta-de-voto-distrital-para-vereadores-aguarda-definicao-do-senado | <https://profmatheus.com/2012/10/06/proposta-de-voto-distrital-para-vereadores-aguarda-definicao-do-senado/> | democracia, politica, reforma-politica, representacao-politica | ccj, eleicoes, eleicoes-2012, tribunal-superior-eleitoral, voto-distrital |
| 3176 | post | 2012-10-08 | Quando a falta de conhecimento prevalece | quando-a-falta-de-conhecimento-prevalece | <https://profmatheus.com/2012/10/08/quando-a-falta-de-conhecimento-prevalece/> | cultura, democracia, direito, eleicoes-2012, partidos-politicos, politica | criciuma, voto-em-branco, voto-nulo |
| 3180 | post | 2012-10-10 | "O PT perdeu nas eleições" | o-pt-perdeu-nas-eleicoes | <https://profmatheus.com/2012/10/10/o-pt-perdeu-nas-eleicoes/> | democracia, eleicoes, eleicoes-2012, partidos-politicos | pt |
| 3182 | post | 2013-02-27 | — | 3182-2 | <https://profmatheus.com/2013/02/27/3182-2/> | politica | — |
| 3183 | post | 2013-05-23 | Democracia contemporânea | democracia-contemporanea | <https://profmatheus.com/2013/05/23/democracia-contemporanea/> | politica | democracia |
| 3186 | post | 2013-10-01 | Síntese do pensamento político sobre o estado moderno | sintese-do-pensamento-politico-sobre-o-estado-moderno | <https://profmatheus.com/2013/10/01/sintese-do-pensamento-politico-sobre-o-estado-moderno/> | politica | estado, estado-moderno, federalistas, hobbes, locke, montesquieu, rousseau |
| 3188 | post | 2013-10-01 | Joaquim Barbosa critica legislação brasileira | joaquim-barbosa-critica-legislacao-brasileira | <https://profmatheus.com/2013/10/01/joaquim-barbosa-critica-legislacao-brasileira/> | politica | joaquim-barbosa, judiciario, poder-judiciario |
| 3193 | post | 2013-10-02 | Síntese de Hobbes, Locke e Rousseau | sintese-de-hobbes-locke-e-rousseau | <https://profmatheus.com/2013/10/02/sintese-de-hobbes-locke-e-rousseau/> | politica | estado, hobbes, jean-jacques-rousseau, john-locke, locke, prof-matheus-passos, rousseau, thomas-hobbes |
| 3198 | post | 2013-10-04 | Análise: Barreiras para criação de partidos não garantem representatividade | analise-barreiras-para-criacao-de-partidos-nao-garantem-representatividade | <https://profmatheus.com/2013/10/04/analise-barreiras-para-criacao-de-partidos-nao-garantem-representatividade/> | politica | democracia, eleicoes-2014, marina, marina-silva, participacao-politica, partidos-politicos, rede, representacao |
| 3201 | post | 2013-10-06 | Síntese de Montesquieu e "Os federalistas" | sintese-de-montesquieu-e-os-federalistas | <https://profmatheus.com/2013/10/06/sintese-de-montesquieu-e-os-federalistas/> | cultura, federalismo, politica | ciencia-politica, federacao, federalistas, montesquieu, os-artigos-federalistas, prof-matheus, prof-matheus-passos, separacao-de-poderes, supremo-tribunal-federal, teoria-geral-do-estado, teoria-politica |
| 3203 | post | 2013-10-26 | Seminário "25 Anos da Constituição Federal" | seminario-25-anos-da-constituicao-federal | <https://profmatheus.com/2013/10/26/seminario-25-anos-da-constituicao-federal/> | politica | democracia, partidos-politicos, representacao |
| 3205 | post | 2013-10-26 | Publicação do livro "Reforma do estado e democracia" | publicacao-do-livro-reforma-do-estado-e-democracia | <https://profmatheus.com/2013/10/26/publicacao-do-livro-reforma-do-estado-e-democracia/> | politica | brasil, constituicao, constituicao-federal, democracia, eleicoes, participacao-politica, partidos-politicos, redemocratizacao, reforma-do-estado, representacao, russia |
| 3208 | post | 2013-10-30 | Compete ao Direito mudar o mundo (?) | compete-ao-direito-mudar-o-mundo | <https://profmatheus.com/2013/10/30/compete-ao-direito-mudar-o-mundo/> | politica | campanha-eleitoral, constituicao, democracia, direito, direito-constitucional, direito-eleitoral, direitos, direitos-fundamentais, eleicoes, estado-democratico-de-direito, financial-times, legislacao-eleitoral, participacao-politica, partidos-politicos, reforma-eleitoral, representacao, revolucao-americana-de-1776, sistema-eleitoral, sufragio, supremo-tribunal-federal |
| 3212 | post | 2013-10-30 | Direito e Política: relações óbvias, mas que poucos querem ver | direito-e-politica-relacoes-obvias-mas-que-poucos-querem-ver | <https://profmatheus.com/2013/10/30/direito-e-politica-relacoes-obvias-mas-que-poucos-querem-ver/> | politica | ayres-britto, constituicao, constituicao-brasileira, constituicao-federal, democracia, direito-constitucional, estado-democratico, estado-democratico-de-direito, faculdade-projecao, ministro-ayres-britto, participacao-politica, redemocratizacao, stf, supremo-tribunal-federal |
| 3217 | post | 2013-10-31 | Amigos para sempre! | amigos-para-sempre | <https://profmatheus.com/2013/10/31/amigos-para-sempre/> | politica | jose-sarney, lula, sarney |
| 3220 | post | 2013-11-01 | Homenagem ao Ministro Ayres Britto | homenagem-ao-ministro-ayres-britto | <https://profmatheus.com/2013/11/01/homenagem-ao-ministro-ayres-britto/> | politica | ayres-britto, constituicao, direito, direito-constitucional, faculdade-projecao, ministro-ayres-britto, stf, supremo-tribunal-federal |
| 3223 | post | 2013-11-05 | "Remember the 5th of November..." | remember-the-5th-of-november | <https://profmatheus.com/2013/11/05/remember-the-5th-of-november/> | politica | democracia, midia, mudancas, participacao-politica, representacao, revolucao, v-de-vinganca |
| 3227 | post | 2013-11-08 | Da liberdade de escolha | da-liberdade-de-escolha | <https://profmatheus.com/2013/11/08/da-liberdade-de-escolha/> | politica | capitalismo, economia, escolha, liberdade, midia, sistema-capitalista |
| 3230 | post | 2013-11-12 | Porque os jovens profissionais da geração Y estão infelizes | porque-os-jovens-profissionais-da-geracao-y-estao-infelizes | <https://profmatheus.com/2013/11/12/porque-os-jovens-profissionais-da-geracao-y-estao-infelizes/> | cultura | conhecimento |
| 3232 | post | 2013-11-14 | Cinco dicas para estudar melhor em menos tempo | cinco-dicas-para-estudar-melhor-em-menos-tempo | <https://profmatheus.com/2013/11/14/cinco-dicas-para-estudar-melhor-em-menos-tempo/> | cultura | dicas, estudo, habitos-de-estudo, noticias |
| 3243 | post | 2013-11-16 | A diferença | a-diferenca | <https://profmatheus.com/2013/11/16/a-diferenca/> | politica | brasil, camara-dos-deputados, congresso-nacional, constituicao, corrupcao, democracia, eleicoes-2014, imoralidade, midia, stf, supremo-tribunal-federal |
| 3247 | post | 2013-11-17 | Partidos políticos e sistema partidário | partidos-politicos-e-sistema-partidario | <https://profmatheus.com/2013/11/17/partidos-politicos-e-sistema-partidario/> | democracia, direito, participacao-politica, politica, representacao-politica | constituicao, partidos-politicos, representacao, sistema-eleitoral |
| 3235 | post | 2013-11-18 | Sete dicas para fazer anotações organizadas durante a aula | sete-dicas-para-fazer-anotacoes-organizadas-durante-a-aula | <https://profmatheus.com/2013/11/18/sete-dicas-para-fazer-anotacoes-organizadas-durante-a-aula/> | cultura | dicas, dicas-de-estudo, estudo, habitos-de-estudo |
| 3252 | post | 2013-11-19 | Essa é boa! | essa-e-boa | <https://profmatheus.com/2013/11/19/essa-e-boa/> | cidadania, corrupcao, direito, imoralidade, politica | ap-470, jogo-politico, justica, mensalao, stf, supremo-tribunal-federal, vergonha |
| 3238 | post | 2013-11-20 | Como perder a vergonha de levantar a mão durante a aula | como-perder-a-vergonha-de-levantar-a-mao-durante-a-aula | <https://profmatheus.com/2013/11/20/como-perder-a-vergonha-de-levantar-a-mao-durante-a-aula/> | cultura | dicas, dicas-de-estudo, estudo, habitos-de-estudo |
| 3256 | post | 2013-11-23 | Como fazer um resumo eficiente para estudar para as provas | como-fazer-um-resumo-eficiente-para-estudar-para-as-provas | <https://profmatheus.com/2013/11/23/como-fazer-um-resumo-eficiente-para-estudar-para-as-provas/> | cultura, educacao | avaliacao, avaliacoes, dicas-de-estudo, estudo, habitos-de-estudo, prova, resumo |
| 3259 | post | 2013-11-30 | Quando palavras são desnecessárias | quando-palavras-sao-desnecessarias | <https://profmatheus.com/2013/11/30/quando-palavras-sao-desnecessarias/> | politica | democracia, governo, povo, representacao, representatividade |
| 3262 | post | 2013-11-30 | Você sabe para onde vai seu voto? (1) | voce-sabe-para-onde-vai-seu-voto-1 | <https://profmatheus.com/2013/11/30/voce-sabe-para-onde-vai-seu-voto-1/> | cultura, educacao, eleicoes-2014, participacao-politica, politica, representacao-politica | democracia, eleicao-presidencial, eleicoes, executivo, governador, partidos-politicos, poder-executivo, prefeito, presidente, representacao, senado-federal, senador, sistema-eleitoral, sistema-majoritario |
| 3266 | post | 2013-12-01 | Você sabe para onde vai seu voto? (2) | voce-sabe-para-onde-vai-seu-voto-2 | <https://profmatheus.com/2013/12/01/voce-sabe-para-onde-vai-seu-voto-2/> | cidadania, cultura, democracia, educacao, eleicoes-2014, participacao-politica, politica, reforma-politica, representacao-politica | assembleia-legislativa, camara-dos-deputados, camara-legislativa, congresso-nacional, deputado-distrital, deputado-estadual, deputado-federal, deputados, eleicao-federal, eleicoes, legislativo, partidos-politicos, poder-legislativo, representacao, sistema-eleitoral, sistema-proporcional |
| 3274 | post | 2013-12-02 | Você sabe para onde vai seu voto? (3) | voce-sabe-para-onde-vai-seu-voto-3 | <https://profmatheus.com/2013/12/02/voce-sabe-para-onde-vai-seu-voto-3/> | cidadania, cultura, democracia, direito, educacao, eleicoes-2014, participacao-politica, politica, reforma-politica, representacao-politica | assembleia-legislativa, camara-dos-deputados, camara-legislativa, congresso-nacional, deputado-distrital, deputado-estadual, deputado-federal, deputados, eleicao-federal, eleicao-presidencial, eleicoes, executivo, governador, legislativo, partidos-politicos, poder-executivo, poder-legislativo, prefeito, presidente, representacao, senado-federal, senador, sistema-eleitoral, sistema-majoritario, sistema-proporcional |
| 3276 | post | 2013-12-16 | Vídeo de apresentação do canal no YouTube | video-de-apresentacao-do-canal-no-youtube | <https://profmatheus.com/2013/12/16/video-de-apresentacao-do-canal-no-youtube/> | cultura, educacao, midia, politica | direito, direito-constitucional, direito-eleitoral, youtube |
| 3279 | post | 2013-12-23 | Conheça os 7 melhores lugares para se concentrar nos estudos | conheca-os-7-melhores-lugares-para-se-concentrar-nos-estudos | <https://profmatheus.com/2013/12/23/conheca-os-7-melhores-lugares-para-se-concentrar-nos-estudos/> | cultura | dicas-de-estudo, educacao, estudo, habitos-de-estudo |
| 3282 | post | 2013-12-31 | 10 dicas eficientes para organizar seus estudos em 2014 | 10-dicas-eficientes-para-organizar-seus-estudos-em-2014 | <https://profmatheus.com/2013/12/31/10-dicas-eficientes-para-organizar-seus-estudos-em-2014/> | cultura | dicas-de-estudo, educacao, estudo, habitos-de-estudo |
| 3284 | post | 2014-01-06 | Estratégias para manter a concentração nos estudos | estrategias-para-manter-a-concentracao-nos-estudos | <https://profmatheus.com/2014/01/06/estrategias-para-manter-a-concentracao-nos-estudos/> | cultura, educacao | dicas-de-estudo, estudo, habitos-de-estudo |
| 3289 | post | 2014-01-20 | Cuidado na hora de votar | cuidado-na-hora-de-votar | <https://profmatheus.com/2014/01/20/cuidado-na-hora-de-votar/> | cidadania, cultura, educacao, eleicoes-2014, participacao-politica, politica | coligacoes-partidarias, eleicoes, partido-politico, partidos-politicos, sistema-eleitoral, sistema-partidario, sistema-proporcional, voto-obrigatorio, votos |
| 163677 | post | 2014-01-22 | Obrigado por comprar! | obrigado-por-comprar | <https://profmatheus.com/2014/01/22/obrigado-por-comprar/> | politica | — |
| 3297 | post | 2014-01-23 | Novidades à vista! | novidades-a-vista | <https://profmatheus.com/2014/01/23/novidades-a-vista/> | cidadania, cultura, democracia, direito, educacao, eleicoes, participacao-politica, politica, representacao-politica, teoria-politica | direitos-politicos, partido-politico, partidos-politicos, representacao, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-proporcional |
| 3310 | post | 2014-01-26 | Não estude em cima da hora | nao-estude-em-cima-da-hora | <https://profmatheus.com/2014/01/26/nao-estude-em-cima-da-hora/> | cultura, educacao | dicas-de-estudo, estudos |
| 3312 | post | 2014-02-11 | Livro "Reforma do estado e democracia" em formato ePub | livro-reforma-do-estado-e-democracia-em-formato-epub | <https://profmatheus.com/2014/02/11/livro-reforma-do-estado-e-democracia-em-formato-epub/> | cultura, democracia, direito, economia, educacao, historia, liberalismo, oposicao, participacao-politica, partidos-politicos, politica, reforma-politica | brasil, estado, federacao-da-russia, livro, livros, redemocratizacao, reforma-do-estado, russia |
| 3314 | post | 2014-02-13 | Quatro rotinas de estudo para a faculdade | quatro-rotinas-de-estudo-para-a-faculdade | <https://profmatheus.com/2014/02/13/quatro-rotinas-de-estudo-para-a-faculdade/> | cultura, educacao | dicas-de-estudo, estudo, estudos, habitos-de-estudo |
| 3316 | post | 2014-02-17 | Sete coisas que você deveria saber antes de começar um estágio | sete-coisas-que-voce-deveria-saber-antes-de-comecar-um-estagio | <https://profmatheus.com/2014/02/17/sete-coisas-que-voce-deveria-saber-antes-de-comecar-um-estagio/> | cultura, educacao | dicas-de-estudo, estagio, estudo, estudos, habitos-de-estudo |
| 3330 | post | 2014-02-20 | Saudades de Paulo Maluf | saudades-de-paulo-maluf | <https://profmatheus.com/2014/02/20/saudades-de-paulo-maluf/> | cidadania, democracia, eleicoes, historia, imoralidade, oposicao, partidos-politicos, politica, representacao-politica | brasil-politica, corrupcao, desigualdades-sociais, eleicoes-1982, eleicoes-2014, eleicoes-no-brasil, esquerda-direita-brasil, maluf, mario-covas, militancia, noticias, orestes-quercia, paulo-maluf, paulo-maluf-governador, petistas, psdb-fundacao, pt-fundacao, tucanos |
| 3332 | post | 2014-02-21 | Ucrânia, ontem e hoje | ucrania-ontem-e-hoje | <https://profmatheus.com/2014/02/21/ucrania-ontem-e-hoje/> | cultura, democracia, historia, politica | estados-unidos, eua, federacao-da-russia, kiev, leste-europeu, protesto-social, protestos, redemocratizacao, reforma-do-estado, revolucao, revolucao-laranja, russia, ucrania, uniao-europeia, uniao-sovietica, urss |
| 3373 | post | 2014-02-25 | Livro "Aprendendo a votar" | livro-aprendendo-a-votar | <https://profmatheus.com/2014/02/25/livro-aprendendo-a-votar/> | cultura, direito, educacao, oposicao, participacao-politica, politica, representacao-politica | democracia, direito-constitucional, direito-eleitoral, direitos-fundamentais, direitos-politicos, estado-democratico-de-direito, livro, livros, partidos-politicos, representacao, representatividade, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-proporcional |
| 3377 | post | 2014-03-09 | Como melhor interpretar e absorver suas leituras | como-melhor-interpretar-e-absorver-suas-leituras | <https://profmatheus.com/2014/03/09/como-melhor-interpretar-e-absorver-suas-leituras/> | cultura, educacao | dicas-de-estudo, estudo, estudos, habitos-de-estudo, leitura |
| 3381 | post | 2014-03-15 | Seja bem-vindo! | seja-bem-vindo | <https://profmatheus.com/2014/03/15/seja-bem-vindo/> | cidadania, cultura, democracia, eleicoes-2014, midia, participacao-politica, politica, sobre | ciencia-politica, dicas-de-estudo, direito, direito-constitucional, direito-eleitoral, direitos-politicos, educacao, estudo, estudos, filosofia, habitos-de-estudo, partidos-politicos, sistema-eleitoral, videos, youtube |
| 3386 | post | 2014-03-18 | Governo do DF quer multar “mal-educados” | governo-do-df-quer-multar-mal-educados | <https://profmatheus.com/2014/03/18/governo-do-df-quer-multar-mal-educados/> | autoritarismo, cidadania, cultura, democracia, direito, educacao, imoralidade, liberalismo, meio-ambiente, participacao-politica, politica | camara-legislativa, codigo-de-posturas, distrito-federal, estatuto-das-cidades, gdf, governo-do-distrito-federal, lei, secretaria-de-habitacao |
| 3383 | post | 2014-03-20 | Livros na iBooks Store | livros-na-ibooks-store | <https://profmatheus.com/2014/03/20/livros-na-ibooks-store/> | democracia, educacao, historia, participacao-politica, politica, reforma-politica | brasil, federacao-da-russia, livro, livros, reforma-do-estado, russia |
| 3394 | post | 2014-03-24 | Sorteio do livro "Aprendendo a votar" | sorteio-do-livro-aprendendo-a-votar | <https://profmatheus.com/2014/03/24/sorteio-do-livro-aprendendo-a-votar/> | cidadania, cultura, democracia, direito, direitos-humanos, educacao, historia, imoralidade, oposicao, participacao-politica, partidos-politicos, politica, representacao-politica | ciencia-politica, direito-constitucional, direito-eleitoral, direitos-politicos, eleicoes, eleicoes-no-brasil, estado-democratico, estado-democratico-de-direito, instituicoes-politicas, livro, livros, partido-politico, politica-brasileira, reforma-politica, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-politico, sistema-proporcional, teoria-politica, voto-anulavel, voto-distrital, voto-em-branco, voto-nulo, voto-obrigatorio |
| 3399 | post | 2014-03-26 | "Ainda é cedo para cravar a vitória de Dilma" | ainda-e-cedo-para-cravar-a-vitoria-de-dilma | <https://profmatheus.com/2014/03/26/ainda-e-cedo-para-cravar-a-vitoria-de-dilma/> | democracia, eleicoes-2014, participacao-politica, politica | autoritarismo, corrupcao, dilma, dilma-rousseff, ditadura, ditadura-militar, eleicao-federal, eleicao-presidencial, eleicoes, eleicoes-no-brasil, golpe-militar-de-1964, judiciario, oposicao, partido-politico, partidos-politicos, pmdb, poder-judiciario, psdb, pt, reeleicao, social-democracia |
| 3402 | post | 2014-03-30 | Cinquenta anos do golpe militar | cinquenta-anos-do-golpe-militar | <https://profmatheus.com/2014/03/30/cinquenta-anos-do-golpe-militar/> | cidadania, corrupcao, cultura, democracia, direito, direitos-humanos, educacao, historia, imoralidade, oposicao, participacao-politica, partidos-politicos, politica | ditadura, ditadura-militar, golpe-de-estado, golpe-militar, golpe-militar-de-1964, redemocratizacao |
| 3396 | post | 2014-03-31 | Começou a promoção! | comecou-a-promocao | <https://profmatheus.com/2014/03/31/comecou-a-promocao/> | cidadania, cultura, democracia, direito, educacao, historia, oposicao, participacao-politica, politica, reforma-politica, representacao-politica, teoria-politica | coligacoes-partidarias, disciplina-partidaria, eleicoes, fidelidade-partidaria, livro, livros, partido-politico, partidos-politicos, representacao, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-politico, sistema-proporcional, voto-anulavel, voto-em-branco, voto-facultativo, voto-nulo, voto-obrigatorio |
| 3405 | post | 2014-04-01 | Golpe de 1964 fez do Supremo um 'enfeite institucional', diz pesquisador | golpe-de-1964-fez-do-supremo-um-enfeite-institucional-diz-pesquisador | <https://profmatheus.com/2014/04/01/golpe-de-1964-fez-do-supremo-um-enfeite-institucional-diz-pesquisador/> | autoritarismo, cidadania, cultura, democracia, direito, historia, politica | 1964, ditadura, ditadura-militar, estado-democratico, estado-democratico-de-direito, golpe-de-estado, golpe-militar, golpe-militar-de-1964, judiciario, poder-judiciario, redemocratizacao, regime-militar, stf, supremo-tribunal-federal |
| 3407 | post | 2014-04-02 | Senador Cristovam Buarque comenta o ranking da educação | senador-cristovam-buarque-comenta-o-ranking-da-educacao | <https://profmatheus.com/2014/04/02/senador-cristovam-buarque-comenta-o-ranking-da-educacao/> | uncategorized | educacao, futebol |
| 3409 | post | 2014-04-06 | Brasil é o pior em retorno de imposto à população, aponta estudo | brasil-e-o-pior-em-retorno-de-imposto-a-populacao-aponta-estudo | <https://profmatheus.com/2014/04/06/brasil-e-o-pior-em-retorno-de-imposto-a-populacao-aponta-estudo/> | cidadania, economia, eleicoes-2014, imoralidade, politica | carga-tributaria, ibpt, idh, impostos, indice-de-desenvolvimento-humano, instituto-brasileiro-de-planejamento, ocde, onu, organizacao-das-nacoes-unidas, organizacao-para-a-cooperacao-e-o-desenvolvimento-economico, populacao, qualidade-de-vida, receita-federal, retorno |
| 3413 | post | 2014-04-09 | Abaixo da linha d’água | abaixo-da-linha-dagua | <https://profmatheus.com/2014/04/09/abaixo-da-linha-dagua/> | corrupcao, democracia, eleicoes, eleicoes-2014 | cpi, dilma, dilma-rousseff, petrobras |
| 3415 | post | 2014-04-14 | Para Ronaldo Fonseca, partidos é que trazem ameaças à democracia | para-ronaldo-fonseca-partidos-e-que-trazem-ameacas-a-democracia | <https://profmatheus.com/2014/04/14/para-ronaldo-fonseca-partidos-e-que-trazem-ameacas-a-democracia/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, eleicoes, eleicoes-2014, imoralidade, oposicao, participacao-politica, politica, religiao, sistema-eleitoral | agnelo, agnelo-queiroz, camara-dos-deputados, coligacoes-partidarias, deputado-federal, deputados, dilma, dilma-rousseff, direitos-humanos, disciplina-partidaria, executivo, fernando-henrique-cardoso, fhc, fidelidade-partidaria, gdf, governo-do-distrito-federal, joaquim-roriz, legislativo, lula, partido-politico, partidos-politicos, poder-executivo, poder-legislativo, pros, reforma-economica, reforma-eleitoral, reforma-politica, ronaldo-fonseca, roriz, senado-federal, sistema-partidario |
| 3417 | post | 2014-04-16 | Diálogos eleitorais | dialogos-eleitorais | <https://profmatheus.com/2014/04/16/dialogos-eleitorais/> | direito-eleitoral-2, midia, politica, representacao-politica | direito-eleitoral |
| 3420 | post | 2014-04-22 | A Constituição e os direitos de primeira e segunda dimensões | a-constituicao-e-os-direitos-de-primeira-e-segunda-dimensoes | <https://profmatheus.com/2014/04/22/a-constituicao-e-os-direitos-de-primeira-e-segunda-dimensoes/> | cidadania, direito, direito-constitucional-2, educacao, historia, participacao-politica, politica, representacao-politica | constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, direitos-fundamentais, direitos-politicos, liberalismo, primeira-dimensao, segunda-dimensao |
| 3422 | post | 2014-04-23 | Direitos políticos positivos: alistabilidade e elegibilidade | direitos-politicos-positivos-alistabilidade-e-elegibilidade | <https://profmatheus.com/2014/04/23/direitos-politicos-positivos-alistabilidade-e-elegibilidade/> | cidadania, democracia, direito, direito-constitucional-2, direito-eleitoral-2, educacao, eleicoes, participacao-politica, politica, representacao-politica | alistabilidade, constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, direito-eleitoral, direitos-fundamentais, direitos-politicos, elegibilidade, votos |
| 3431 | post | 2014-04-29 | Livro "A aplicabilidade do princípio do não-retrocesso aos direitos sociais" | livro-a-aplicabilidade-do-principio-do-nao-retrocesso-aos-direitos-sociais | <https://profmatheus.com/2014/04/29/livro-a-aplicabilidade-do-principio-do-nao-retrocesso-aos-direitos-sociais/> | cultura, direito, direito-constitucional-2, educacao | direitos-de-segunda-dimensao, direitos-fundamentais, direitos-sociais, distrito-federal, formato-digital, livro, livros, nao-retrocesso, pesquisa-de-campo, segunda-dimensao, tcc |
| 3424 | post | 2014-04-30 | Baixa de preços nos livros | baixa-de-precos-nos-livros | <https://profmatheus.com/2014/04/30/baixa-de-precos-nos-livros/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, eleicoes, participacao-politica, politica, representacao-politica, teoria-politica | direito-constitucional, direito-eleitoral, direitos-fundamentais, direitos-politicos, estado-democratico, estado-democratico-de-direito, livro, livros, partido-politico, partidos-politicos, representacao, representatividade, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-politico, sistema-proporcional, voto-anulavel, voto-distrital, voto-distrital-misto, voto-em-branco, voto-facultativo, voto-nulo, voto-obrigatorio, votos |
| 3434 | post | 2014-05-06 | Por que o eleitor deve mudar a forma de votar | por-que-o-eleitor-deve-mudar-a-forma-de-votar | <https://profmatheus.com/2014/05/06/por-que-o-eleitor-deve-mudar-a-forma-de-votar/> | cultura, democracia, educacao, participacao-politica, politica | cidadania, eleicoes, eleitor, marketing-politico, politico, politicos, voto-em-branco, voto-facultativo, voto-nulo, voto-obrigatorio, votos |
| 3445 | post | 2014-05-07 | Propaganda eleitoral fora de época corre solta em Brasília | propaganda-eleitoral-fora-de-epoca-corre-solta-em-brasilia | <https://profmatheus.com/2014/05/07/propaganda-eleitoral-fora-de-epoca-corre-solta-em-brasilia/> | politica | — |
| 3440 | post | 2014-05-09 | 69 anos do fim da Segunda Guerra Mundial | 69-anos-do-fim-da-segunda-guerra-mundial | <https://profmatheus.com/2014/05/09/69-anos-do-fim-da-segunda-guerra-mundial/> | cultura, educacao, historia | alemanha, estados-unidos, eua, europa, franca, inglaterra, italia, reino-unido, segunda-guerra-mundial, uniao-sovietica, urss |
| 3455 | post | 2014-05-10 | Ministro diz que TSE está "flexibilizando" com pré-candidatos | ministro-diz-que-tse-esta-flexibilizando-com-pre-candidatos | <https://profmatheus.com/2014/05/10/ministro-diz-que-tse-esta-flexibilizando-com-pre-candidatos/> | cidadania, democracia, direito-eleitoral-2, eleicoes-2014, politica | campanha-eleitoral, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, lula, marco-aurelio-mello, propaganda-eleitoral, reeleicao, tribunal-superior-eleitoral, tse |
| 3436 | post | 2014-05-13 | Análise sucinta de "O príncipe", de Maquiavel | analise-sucinta-de-o-principe-de-maquiavel | <https://profmatheus.com/2014/05/13/analise-sucinta-de-o-principe-de-maquiavel/> | cultura, educacao, historia, politica, teoria-politica | aristoteles, ciencia-politica, fortuna, maquiavel, o-principe, platao, principe, renascentismo, renascimento, virtu, virtude |
| 3438 | post | 2014-05-16 | A Renascença Florentina | a-renascenca-florentina | <https://profmatheus.com/2014/05/16/a-renascenca-florentina/> | cultura, educacao, historia, teoria-politica | antiguidade, burguesia, estado, florenca, igreja, italia, maquiavel, o-principe, principe, renascenca, renascimento, veneza |
| 3456 | post | 2014-05-19 | Brasil é foguete amarrado ao chão, diz jornalista da Economist | brasil-e-foguete-amarrado-ao-chao-diz-jornalista-da-economist | <https://profmatheus.com/2014/05/19/brasil-e-foguete-amarrado-ao-chao-diz-jornalista-da-economist/> | cultura, economia, eleicoes-2014, infraestrutura, midia, politica | brasil, desigualdades-sociais, dilma, dilma-rousseff, economia-brasileira, economist, eleicoes, helen-joyce, preconceito, the-economist |
| 3727 | post | 2014-06-07 | Ronaldo Fenômeno: “Tem que baixar o cacete mesmo” | ronaldo-fenomeno-tem-que-baixar-o-cacete-mesmo | <https://profmatheus.com/2014/06/07/ronaldo-fenomeno-tem-que-baixar-o-cacete-mesmo/> | cultura, participacao-politica, politica | copa, copa-2014, ronaldo, violencia |
| 4247 | post | 2014-06-10 | Qual a sua opinião? | qual-a-sua-opiniao | <https://profmatheus.com/2014/06/10/qual-a-sua-opiniao/> | politica | concentracao, justica, renda |
| 56245 | post | 2014-06-17 | Troca de farpas entre candidatos não fortalece processo eleitoral, afirmam analistas | troca-de-farpas-entre-candidatos-nao-fortalece-processo-eleitoral-afirmam-analistas | <https://profmatheus.com/2014/06/17/troca-de-farpas-entre-candidatos-nao-fortalece-processo-eleitoral-afirmam-analistas/> | cultura, democracia, eleicoes-2014, imoralidade, oposicao, participacao-politica, partidos-politicos, politica | aecio, aecio-neves, campanha-eleitoral, dilma, dilma-rousseff, eduardo-campos, eleicao-federal, eleicao-presidencial, eleicoes, eleicoes-no-brasil, fernando-henrique-cardoso, fhc, joaquim-barbosa, lula, presidencia-da-republica |
| 140208 | post | 2014-07-03 | Distritais aproveitam distração da Copa para mudar regras de ocupação urbana no DF | distritais-aproveitam-distracao-da-copa-para-mudar-regras-de-ocupacao-urbana-no-df | <https://profmatheus.com/2014/07/03/distritais-aproveitam-distracao-da-copa-para-mudar-regras-de-ocupacao-urbana-no-df/> | politica | — |
| 140511 | post | 2014-07-05 | Publicação de mais um artigo | publicacao-de-mais-um-artigo | <https://profmatheus.com/2014/07/05/publicacao-de-mais-um-artigo/> | historia | estado, estado-moderno, federacao-da-russia, nacao, russia |
| 143101 | post | 2014-07-16 | TJ-MA reconhece união estável paralela ao casamento | tj-ma-reconhece-uniao-estavel-paralela-ao-casamento | <https://profmatheus.com/2014/07/16/tj-ma-reconhece-uniao-estavel-paralela-ao-casamento/> | direito | codigo-civil, direito-de-familia, familias-paralelas, tribunal-de-justica, uniao-estavel |
| 145619 | post | 2014-07-25 | Pesquisa sobre eleições e propaganda política | pesquisa-sobre-eleicoes-e-propaganda-politica | <https://profmatheus.com/2014/07/25/pesquisa-sobre-eleicoes-e-propaganda-politica/> | cidadania, direito-eleitoral-2, educacao, eleicoes, politica | aprendendo-a-votar, livros, pesquisa-de-campo, pesquisas-eleitorais, processo-eleitoral, propaganda-eleitoral |
| 146001 | post | 2014-07-27 | Prof. Saul Tourinho Leal lança novo livro sobre direitos fundamentais | prof-saul-tourinho-leal-lanca-novo-livro-sobre-direitos-fundamentais | <https://profmatheus.com/2014/07/27/prof-saul-tourinho-leal-lanca-novo-livro-sobre-direitos-fundamentais/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direitos-humanos, educacao | africa-do-sul, albie-sachs, brasil, conciliacao-nacional, direitos, direitos-fundamentais, esperanca, jawaharlal-nehru, mahatma-gandhi, nelson-mandela, saul-tourinho-leal, thomas-jefferson |
| 146122 | post | 2014-07-28 | Eleições 2014: nas urnas, o tipo de ocupação urbana que eleitor deseja para Brasília | eleicoes-2014-nas-urnas-o-tipo-de-ocupacao-urbana-que-eleitor-deseja-para-brasilia | <https://profmatheus.com/2014/07/28/eleicoes-2014-nas-urnas-o-tipo-de-ocupacao-urbana-que-eleitor-deseja-para-brasilia/> | politica | — |
| 146055 | post | 2014-07-29 | &#91;ATUALIZADO&#93; Como entender o conflito Rússia-Ucrânia? | como-entender-o-conflito-russia-ucrania | <https://profmatheus.com/2014/07/29/como-entender-o-conflito-russia-ucrania/> | cultura, relacoes-internacionais | alemanha, estados-unidos, federacao-da-russia, leste-europeu, russia, ucrania, uniao-europeia, uniao-sovietica |
| 152969 | post | 2014-08-25 | Fazer o necessário ou fazer o correto? | fazer-o-necessario-ou-fazer-o-correto | <https://profmatheus.com/2014/08/25/fazer-o-necessario-ou-fazer-o-correto/> | educacao, historia, politica, teoria-politica | fortuna, maquiavel, o-principe, virtu |
| 153753 | post | 2014-08-29 | "Eu tenho um sonho" | eu-tenho-um-sonho | <https://profmatheus.com/2014/08/29/eu-tenho-um-sonho/> | cultura, democracia, direito, direito-constitucional-2, educacao, historia, imoralidade, participacao-politica, politica | direitos-civis, jr, martin-luther-king, racismo |
| 154476 | post | 2014-08-31 | Matar o gordinho ou não? O que as escolhas morais têm a ver com o Direito? | matar-o-gordinho-ou-nao-o-que-as-escolhas-morais-tem-a-ver-com-o-direito | <https://profmatheus.com/2014/08/31/matar-o-gordinho-ou-nao-o-que-as-escolhas-morais-tem-a-ver-com-o-direito/> | direito, direito-constitucional-2, midia, teoria-juridica | aristoteles, bentham, constituicao, dignidade, dignidade-humana, direito-e-moral, dworkin, escolha, escolha-fundamental, escolha-moral, filosofia-moral, hermeneutica, hermeneutica-filosofica, jurisdicao-constitucional, justica, kant, michael-sandel, rawls, sandel |
| 155565 | post | 2014-09-04 | A inflação legislativa a partir da Constituição Federal de 1988 | a-inflacao-legislativa-a-partir-da-constituicao-federal-de-1988 | <https://profmatheus.com/2014/09/04/a-inflacao-legislativa-a-partir-da-constituicao-federal-de-1988/> | direito-constitucional-2, historia, teoria-juridica | camara-dos-deputados, congresso-nacional, consolidacao-legislativa, constituicao, direito, direito-constitucional, inflacao-legislativa, legislativo, senado-federal |
| 155568 | post | 2014-09-11 | O financiamento de campanha eleitoral e sua influência na representação política | o-financiamento-de-campanha-eleitoral-e-sua-influencia-na-representacao-politica | <https://profmatheus.com/2014/09/11/o-financiamento-de-campanha-eleitoral-e-sua-influencia-na-representacao-politica/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, educacao, eleicoes, representacao-politica, teoria-juridica, teoria-politica | campanha-eleitoral, estado-democratico, estado-democratico-de-direito, financiamento-de-campanha, financiamento-privado, financiamento-publico, representacao, representatividade |
| 158945 | post | 2014-09-22 | O eleitor e o "rouba, mas faz" | o-eleitor-e-o-rouba-mas-faz | <https://profmatheus.com/2014/09/22/o-eleitor-e-o-rouba-mas-faz/> | corrupcao, cultura, democracia, eleicoes, imoralidade | — |
| 159495 | post | 2014-10-07 | Só 35 deputados se elegeram com a própria votação | so-35-deputados-se-elegeram-com-a-propria-votacao | <https://profmatheus.com/2014/10/07/so-35-deputados-se-elegeram-com-a-propria-votacao/> | direito-constitucional-2, direito-eleitoral-2, eleicoes-2014, participacao-politica | camara-dos-deputados, campanha-eleitoral, congresso-nacional, direito-eleitoral, eleicao-parlamentar, eleicoes, financiamento-de-campanha, quociente-eleitoral, quociente-partidario, sistema-proporcional |
| 160696 | post | 2014-10-18 | Cabeado para dar errado | cabeado-para-dar-errado | <https://profmatheus.com/2014/10/18/cabeado-para-dar-errado/> | cidadania, cultura, democracia, direito-eleitoral-2, eleicoes-2014, participacao-politica, partidos-politicos, politica, reforma-politica | aecio, aecio-neves, campanha-eleitoral, collor, dilma, dilma-rousseff, direito-eleitoral, eleicao-presidencial, eleicoes, justica-eleitoral, lula, pesquisas-eleitorais, propaganda-eleitoral, sistema-eleitoral |
| 160836 | post | 2014-10-20 | A coisa pública e a coisa privada | a-coisa-publica-e-a-coisa-privada | <https://profmatheus.com/2014/10/20/a-coisa-publica-e-a-coisa-privada/> | cidadania, cultura, democracia, direito-eleitoral-2, educacao, eleicoes, eleicoes-2014, imoralidade, midia, politica | aecio, aecio-neves, bolsa-familia, campanha-eleitoral, dilma, dilma-rousseff, inflacao, propaganda-eleitoral |
| 160838 | post | 2014-10-20 | Nossa política, mãe da "herança maldita" | nossa-politica-mae-da-heranca-maldita | <https://profmatheus.com/2014/10/20/nossa-politica-mae-da-heranca-maldita/> | cidadania, cultura, democracia, direito, direito-eleitoral-2, educacao, eleicoes-2014, federalismo, historia, imoralidade, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | campanha-eleitoral, clausula-de-barreira, coligacoes, eleicoes, fernando-henrique-cardoso, fhc, governo, heranca-maldita, lula, partidos-politicos, pt, representacao, senado-federal, sistema-eleitoral, sistema-partidario, sistema-proporcional |
| 160841 | post | 2014-10-21 | A falácia da corrupção | a-falacia-da-corrupcao | <https://profmatheus.com/2014/10/21/a-falacia-da-corrupcao/> | cidadania, corrupcao, democracia, educacao, eleicoes-2014, imoralidade, midia, oposicao | eleicoes, estado |
| 160982 | post | 2014-10-22 | Vamos falar de democracia? | vamos-falar-de-democracia | <https://profmatheus.com/2014/10/22/vamos-falar-de-democracia/> | autoritarismo, cultura, democracia, direito-eleitoral-2, economia, eleicoes-2014, participacao-politica, politica | aecio, aecio-neves, brasil, campanha-eleitoral, cidadania, cidadao, constituicao, desigualdades-sociais, dilma, dilma-rousseff, direito-constitucional, direito-eleitoral, ditadura, educacao, eleicoes, estado-democratico, facebook, redes-sociais, whatsapp |
| 161546 | post | 2014-10-30 | Novo momento político - o pós-eleições | novo-momento-politico-o-pos-eleicoes | <https://profmatheus.com/2014/10/30/novo-momento-politico-o-pos-eleicoes/> | cidadania, cultura, democracia, direito-eleitoral-2, educacao, eleicoes, eleicoes-2014, historia, oposicao, participacao-politica, partidos-politicos, politica | aecio, aecio-neves, camara-dos-deputados, campanha-eleitoral, dilma, dilma-rousseff, montesquieu, pmdb, polibio, psdb, pt, republica, senado-federal |
| 162048 | post | 2014-11-05 | Sistema político brasileiro é um convite à corrupção, diz cientista político português | sistema-politico-brasileiro-e-um-convite-a-corrupcao-diz-cientista-politico-portugues | <https://profmatheus.com/2014/11/05/sistema-politico-brasileiro-e-um-convite-a-corrupcao-diz-cientista-politico-portugues/> | cidadania, corrupcao, democracia, direito-constitucional-2, economia, educacao, eleicoes, eleicoes-2014, historia, oposicao, participacao-politica, politica, representacao-politica | bipartidarismo, camara-dos-deputados, estado-democratico, ideologias, partidos-politicos, portugal, sistema-de-coalizao, sistema-eleitoral, sistema-partidario |
| 162128 | post | 2014-11-06 | Diálogo ou novas imposturas? | dialogo-ou-novas-imposturas | <https://profmatheus.com/2014/11/06/dialogo-ou-novas-imposturas/> | democracia, eleicoes-2014, imoralidade, participacao-politica, politica | aecio, aecio-neves, campanha-eleitoral, cpi, dilma, dilma-rousseff, eleicao-presidencial, eleicoes, fernando-henrique-cardoso, fhc, jogo-politico, lula, oposicao, partidos-politicos, propaganda-eleitoral, psdb, pt |
| 162232 | post | 2014-11-09 | Os 25 anos da queda do Muro de Berlim | os-25-anos-da-queda-do-muro-de-berlim | <https://profmatheus.com/2014/11/09/os-25-anos-da-queda-do-muro-de-berlim/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direitos-humanos, educacao, historia, imoralidade, liberalismo, midia, participacao-politica, politica, reforma-politica | alemanha, berlim, muro, separacao, video, youtube |
| 163305 | post | 2014-11-24 | Magistrados com mandato | magistrados-com-mandato | <https://profmatheus.com/2014/11/24/magistrados-com-mandato/> | democracia, direito, politica | lewandowski, mandato, ricardo-lewandowski, stf, supremo-tribunal-federal |
| 163499 | post | 2014-11-27 | Simples assim | simples-assim | <https://profmatheus.com/2014/11/27/simples-assim/> | autoritarismo, historia, imoralidade, politica | ditadura |
| 163586 | post | 2014-11-30 | Depois do vendaval | depois-do-vendaval | <https://profmatheus.com/2014/11/30/depois-do-vendaval/> | cidadania, corrupcao, democracia, imoralidade, midia, partidos-politicos, politica | berlusconi, brasil, companheiros-empresarios, governo-socialista, italia, lisboa, lula, maos-limpas, paris, partido-politico, petrobras, portugal, socialismo, vontade-popular |
| 163589 | post | 2014-12-01 | Piratas e corsários | piratas-e-corsarios | <https://profmatheus.com/2014/12/01/piratas-e-corsarios/> | cidadania, corrupcao, democracia, imoralidade, midia, politica | eletrobras, estado-democratico, estado-democratico-de-direito, impeachment, pac, petrobras, presidencia, presidencia-da-republica, presidente, programa-de-aceleracao-do-crescimento, republica, roubo |
| 163593 | post | 2014-12-10 | Crimes da ditadura: STF “versus” CNV e Corte Interamericana | crimes-da-ditadura-stf-versus-cnv-e-corte-interamericana | <https://profmatheus.com/2014/12/10/crimes-da-ditadura-stf-versus-cnv-e-corte-interamericana/> | autoritarismo, cidadania, cultura, democracia, direito, direito-constitucional-2, direitos-humanos, historia, imoralidade, participacao-politica, politica | comissao-nacional-da-verdade, constituicao, constituicao-brasileira, constituicao-federal, convencao-americana-de-direitos-humanos, corte-interamericana, declaracao-universal-dos-direitos-humanos, dilma, dilma-rousseff, forcas-armadas, lei-de-anistia, stf, supremo-tribunal-federal |
| 163597 | post | 2014-12-11 | Lula, Dilma e o petrolão | lula-dilma-e-o-petrolao | <https://profmatheus.com/2014/12/11/lula-dilma-e-o-petrolao/> | corrupcao, democracia, direito-constitucional-2, direito-eleitoral-2, economia, eleicoes, eleicoes-2010, eleicoes-2014, imoralidade, oposicao, participacao-politica, partidos-politicos, patrimonialismo, politica | dilma, dilma-rousseff, lula, pac, petrobras, programa-de-aceleracao-do-crescimento, republica |
| 163600 | post | 2014-12-14 | O jurista Dr. Google não precisa mais de professores? | o-jurista-dr-google-nao-precisa-mais-de-professores | <https://profmatheus.com/2014/12/14/o-jurista-dr-google-nao-precisa-mais-de-professores/> | cidadania, direito, teoria-juridica | educacao, estudo, facebook, google, habitos-de-estudo, professor, whatsapp |
| 163603 | post | 2014-12-23 | Triste realidade | triste-realidade | <https://profmatheus.com/2014/12/23/triste-realidade/> | cidadania, economia | bancos, cidadao, governo |
| 163606 | post | 2014-12-24 | Feliz Natal e Próspero 2015! | feliz-natal-e-prospero-2015 | <https://profmatheus.com/2014/12/24/feliz-natal-e-prospero-2015/> | midia | canal-do-prof-matheus |
| 163608 | post | 2014-12-26 | Corrupção: sua natureza e malefícios | corrupcao-sua-natureza-e-maleficios | <https://profmatheus.com/2014/12/26/corrupcao-sua-natureza-e-maleficios/> | cidadania, corrupcao, cultura, democracia, economia, educacao, eleicoes, historia, imoralidade, oposicao, participacao-politica, patrimonialismo, politica, reforma-politica, religiao | capitalismo, dilma, dilma-rousseff, hobbes, kant, midia, petrobras, pt, redes-sociais, riqueza, santo-agostinho, thomas-hobbes, trabalhador |
| 163612 | post | 2014-12-27 | Ministério da Educação altera regras para criação de cursos de Direito | ministerio-da-educacao-altera-regras-para-criacao-de-cursos-de-direito | <https://profmatheus.com/2014/12/27/ministerio-da-educacao-altera-regras-para-criacao-de-cursos-de-direito/> | educacao | direito, estudo, exame-da-oab, exame-da-ordem, mec, ministerio-da-educacao, oab, ordem-dos-advogados-do-brasil |
| 163615 | post | 2015-01-02 | Os números de 2014 | os-numeros-de-2014 | <https://profmatheus.com/2015/01/02/os-numeros-de-2014/> | politica | — |
| 163617 | post | 2015-01-12 | Visita ao túmulo de Maquiavel em Florença, Itália | visita-ao-tumulo-de-maquiavel-em-florenca-italia | <https://profmatheus.com/2015/01/12/visita-ao-tumulo-de-maquiavel-em-florenca-italia/> | cultura, direito, historia, politica, teoria-politica | ciencia-politica, estado, florenca, fortuna, italia, maquiavel, o-principe, renascimento, virtu |
| 163621 | post | 2015-01-28 | Visita a Auschwitz | visita-a-auschwitz | <https://profmatheus.com/2015/01/28/visita-a-auschwitz/> | cultura, democracia, direitos-humanos, educacao, historia, imoralidade, midia, politica | alemanha, auschwitz, birkenau, dachau, holocausto, nazismo, polonia, sachsenhausen |
| 163733 | post | 2015-02-06 | É possível realizar mudanças no Brasil? | e-possivel-realizar-mudancas-no-brasil | <https://profmatheus.com/2015/02/06/e-possivel-realizar-mudancas-no-brasil/> | cidadania, corrupcao, cultura, democracia, direito-constitucional-2, direito-eleitoral-2, educacao, eleicoes, historia, imoralidade, midia, participacao-politica, patrimonialismo, politica, representacao-politica, teoria-juridica, teoria-politica | bobbio, brasil, campanha-eleitoral, constituicao, direito, direito-constitucional, direito-eleitoral, direitos-politicos, jogo-politico, mudanca-politica, norberto-bobbio, oposicao, partidos-politicos, poder, poder-executivo, poder-judiciario, poder-legislativo, povo, propaganda-eleitoral, reforma-politica, sistema-eleitoral, sistema-proporcional |
| 163734 | post | 2015-02-10 | O direito educacional brasileiro | o-direito-educacional-brasileiro | <https://profmatheus.com/2015/02/10/o-direito-educacional-brasileiro/> | cidadania, direito-constitucional-2 | constituicao, direito, direito-constitucional, educacao, fdul, lisboa, nelb |
| 163720 | post | 2015-02-16 | Cidadania | cidadania | <https://profmatheus.com/2015/02/16/cidadania/> | cultura, democracia, direito, historia, midia, participacao-politica, politica | brasil, cidadania, cidadao, educacao, familia, legislativo, mudanca, poder-legislativo, portugal, responsabilidade |
| 163774 | post | 2015-02-19 | Novos livros digitais disponíveis | novos-livros-digitais-publicados | <https://profmatheus.com/2015/02/19/novos-livros-digitais-publicados/> | cidadania, cultura, democracia, direito, direito-constitucional-2, educacao, participacao-politica, partidos-politicos, politica, reforma-politica, teoria-juridica, teoria-politica | brasilia, estado, estado-democratico, estado-democratico-de-direito, estado-moderno, formato-digital, ibooks, ibooks-store, ipad, iphone, ipod, ipod-touch, jurisprudencia, livro, livros, patrimonio-cultural, reforma-do-estado, teoria-geral-do-estado, tjdft, tribunal-de-justica-do-distrito-federal-e-territorios |
| 163869 | post | 2015-02-23 | Impeachment ou não? | impeachment-ou-nao | <https://profmatheus.com/2015/02/23/impeachment-ou-nao/> | cidadania, corrupcao, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, eleicoes-2014, imoralidade, midia, oposicao, participacao-politica, politica, teoria-juridica, teoria-politica | campanha-eleitoral, codigo-eleitoral, dalmo-de-abreu-dallari, dilma, dilma-rousseff, direito-eleitoral, eleicao-federal, eleicao-presidencial, eleicoes, eleicoes-no-brasil, impeachment, ives-gandra-da-silva-martins, justica-eleitoral, legislacao-eleitoral, petrobras, processo-eleitoral, reeleicao |
| 163990 | post | 2015-03-06 | Todo o poder emana do povo | todo-o-poder-emana-do-povo | <https://profmatheus.com/2015/03/06/todo-o-poder-emana-do-povo/> | cidadania, cultura, democracia, direito-constitucional-2, direito-eleitoral-2, educacao, participacao-politica, partidos-politicos, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | 12-5272011, bobbio, cidadao-brasileiro, codigo-eleitoral, constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, direito-eleitoral, eleicoes, eleitor, legislacao-eleitoral, lei-de-acesso-a-informacao, lei-no-12-5272011, norberto-bobbio, processo-eleitoral, sistema-eleitoral, sistema-majoritario, sistema-proporcional, sufragio |
| 164005 | post | 2015-03-09 | Novidades da semana | novidades-da-semana | <https://profmatheus.com/2015/03/09/novidades-da-semana/> | cidadania, cultura, educacao, teoria-juridica | direito, direito-penal, google, google-play, livro, livros, operadores-do-direito, pdf |
| 164017 | post | 2015-03-11 | Senado aprova fim das coligações nas eleições proporcionais | senado-aprova-fim-das-coligacoes-nas-eleicoes-proporcionais | <https://profmatheus.com/2015/03/11/senado-aprova-fim-das-coligacoes-nas-eleicoes-proporcionais/> | cidadania, democracia, direito, direito-constitucional-2, direito-eleitoral-2, participacao-politica, politica, representacao-politica, teoria-juridica, teoria-politica | eleicao-parlamentar, eleicao-presidencial, eleicoes, eleicoes-no-brasil, quociente-eleitoral, reforma-eleitoral, reforma-politica, senado-federal, sistema-proporcional |
| 164867 | post | 2015-03-16 | Pesquisa sobre processo e propaganda eleitoral | pesquisa-sobre-partidos-politicos-e-propaganda-eleitoral | <https://profmatheus.com/2015/03/16/pesquisa-sobre-partidos-politicos-e-propaganda-eleitoral/> | cidadania, cultura, educacao, eleicoes, participacao-politica, politica, representacao-politica, teoria-juridica, teoria-politica | partido-politico, partidos-politicos, pesquisa-de-campo, pesquisas-eleitorais, propaganda-eleitoral |
| 165595 | post | 2015-03-23 | Existe "intervenção militar constitucional"? | existe-intervencao-militar-constitucional | <https://profmatheus.com/2015/03/23/existe-intervencao-militar-constitucional/> | autoritarismo, cidadania, cultura, democracia, direito, direito-constitucional-2, educacao, eleicoes, historia, imoralidade, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, ditadura-militar, forcas-armadas, golpe-militar, intervencao-federal, intervencao-militar, manifestacoes, militares, presidencia-da-republica, regime-militar |
| 165643 | post | 2015-03-25 | Promocodes para livros digitais | promocodes-para-livros-digitais | <https://profmatheus.com/2015/03/25/promocodes-para-livros-digitais/> | cidadania, cultura, democracia, direito-constitucional-2, direito-eleitoral-2, educacao, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | aprendendo-a-votar, campanha-eleitoral, codigo-eleitoral, direito-eleitoral, eleicao-federal, eleicao-parlamentar, eleicao-presidencial, eleicoes, eleicoes-no-brasil, eleitor, eleitorado, estado-democratico, estado-democratico-de-direito, livro, livros, maquiavel, marketing-eleitoral, o-principe, processo-eleitoral, propaganda-eleitoral, quociente-eleitoral, reeleicao, sistema-eleitoral |
| 165647 | post | 2015-03-27 | Promocodes do livro para iPad | promocodes-do-livro-para-ipad | <https://profmatheus.com/2015/03/27/promocodes-do-livro-para-ipad/> | direito, educacao, politica | aprendendo-a-votar, ipad, livro, livros |
| 166036 | post | 2015-03-28 | Novo livro disponibilizado gratuitamente | novo-livro-disponibilizado-gratuitamente | <https://profmatheus.com/2015/03/28/novo-livro-disponibilizado-gratuitamente/> | cidadania, cultura, direito-constitucional-2, direitos-humanos, teoria-juridica | aborto, aborto-legal, autonomia-da-mulher, dignidade, dignidade-humana, editora-vestnik, livro, livros, vestnik |
| 165650 | post | 2015-03-30 | Promocodes do livro para iPad/iPhone/iPod Touch/Mac | promocodes-do-livro-para-ipadiphoneipod-touchmac | <https://profmatheus.com/2015/03/30/promocodes-do-livro-para-ipadiphoneipod-touchmac/> | direito, educacao, politica | aprendendo-a-votar, ipad, iphone, ipod, ipod-touch, livro, livros |
| 165652 | post | 2015-04-01 | Promocodes para o livro "O príncipe", de Maquiavel | promocodes-para-o-livro-o-principe-de-maquiavel | <https://profmatheus.com/2015/04/01/promocodes-para-o-livro-o-principe-de-maquiavel/> | direito, educacao, historia, politica, teoria-politica | livro, livros, maquiavel, o-principe |
| 170215 | post | 2015-04-15 | Mais um livro gratuito | mais-um-livro-gratuito | <https://profmatheus.com/2015/04/15/mais-um-livro-gratuito/> | cultura, direito, educacao, teoria-juridica | coisa-julgada, concorrencia, livro, livros, ofensa, seguranca, seguranca-juridica |
| 176991 | post | 2015-05-14 | Qual seria um bom prazo para que ocorram eleições no Brasil? | qual-seria-um-bom-prazo-para-que-ocorram-eleicoes-no-brasil | <https://profmatheus.com/2015/05/14/qual-seria-um-bom-prazo-para-que-ocorram-eleicoes-no-brasil/> | cidadania, democracia, direito, direito-constitucional-2, direito-eleitoral-2, participacao-politica, partidos-politicos, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | brasil, campanha-eleitoral, codigo-eleitoral, comissao-especial-de-direito-eleitoral, congresso-nacional, direito-eleitoral, eleicao-federal, eleicao-parlamentar, eleicao-presidencial, eleicoes, eleicoes-municipais, eleicoes-no-brasil, eleitorado, estado-democratico, estado-democratico-de-direito, financiamento-de-campanha, legislacao-eleitoral, oab, ordem-dos-advogados-do-brasil, propaganda-eleitoral |
| 177023 | post | 2015-05-19 | O papel do Senado na aprovação de ministro do STF | o-papel-do-senado-na-aprovacao-de-ministro-do-stf | <https://profmatheus.com/2015/05/19/o-papel-do-senado-na-aprovacao-de-ministro-do-stf/> | democracia, direito, direito-constitucional-2, educacao, politica, teoria-juridica | comissao-de-constituicao-e-justica, constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, direitos-fundamentais, estado, estado-democratico, estado-democratico-de-direito, presidencia, presidencia-da-republica, sabatina, senado, senado-federal, stf, supremo-tribunal-federal |
| 177046 | post | 2015-06-01 | Livro digital lançado pelo NELB | livro-digital-lancado-pelo-nelb | <https://profmatheus.com/2015/06/01/livro-digital-lancado-pelo-nelb/> | cultura, direito, direito-constitucional-2, educacao, politica, teoria-juridica | ativismo-judicial, bens-ambientais, compendio-cientifico, direito-ambiental, direito-civil, direito-constitucional, direito-internacional, direito-penal, direitos-fundamentais, formato-digital, livro, livro-digital, livros, nelb, nucleo-de-estudos-luso-brasileiro |
| 177051 | post | 2015-06-02 | Superior Tribunal de Justiça? | superior-tribunal-de-justica | <https://profmatheus.com/2015/06/02/superior-tribunal-de-justica/> | cidadania, imoralidade | constituicao, gasto-publico, superior-tribunal-de-justica, transparencia |
| 177054 | post | 2015-06-11 | "Não tá fácil pra ninguém" | nao-ta-facil-pra-ninguem | <https://profmatheus.com/2015/06/11/nao-ta-facil-pra-ninguem/> | cidadania, democracia, direito, economia, educacao, participacao-politica, politica, representacao-politica, teoria-juridica, teoria-politica | administracao-publica, brasil, contas-publicas, estado-democratico-de-direito, financiamento-de-campanha, partidos-politicos, portugal, troika |
| 177057 | post | 2015-06-13 | Vídeos sobre Karl Marx | videos-sobre-karl-marx | <https://profmatheus.com/2015/06/13/videos-sobre-karl-marx/> | cultura, educacao, historia, liberalismo, midia, politica | comunismo, direitos-sociais, estado, estado-contemporaneo, estado-moderno, karl-marx, marx, socialismo, teoria-politica |
| 177061 | post | 2015-06-16 | Magna Carta ainda continua a inspirar liberdades contra o Estado arbitrário | magna-carta-ainda-continua-a-inspirar-liberdades-contra-o-estado-arbitrario | <https://profmatheus.com/2015/06/16/magna-carta-ainda-continua-a-inspirar-liberdades-contra-o-estado-arbitrario/> | autoritarismo, cidadania, cultura, democracia, direito, direito-constitucional-2, historia, liberalismo, teoria-juridica, teoria-politica | constituicao, direito-constitucional, direitos-de-primeira-dimensao, estado-democratico-de-direito, liberdade, magna-carta, magna-charta-libertatum, segunda-guerra-mundial, tirania |
| 177065 | post | 2015-06-18 | Quer publicar um artigo? | quer-publicar-um-artigo | <https://profmatheus.com/2015/06/18/quer-publicar-um-artigo/> | cidadania, cultura, direito, educacao, teoria-juridica, teoria-politica | academia, artigo, artigo-cientifico, livro, livro-digital, livros, publicacao, publicacao-academica |
| 177069 | post | 2015-07-04 | Debate sobre a redução da maioridade penal no Brasil | debate-sobre-a-reducao-da-maioridade-penal-no-brasil | <https://profmatheus.com/2015/07/04/debate-sobre-a-reducao-da-maioridade-penal-no-brasil/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direitos-humanos, educacao | brasil, direito-penal, maioridade-penal, reducao |
| 177073 | post | 2015-07-09 | A crucificação e a democracia | a-crucificacao-e-a-democracia | <https://profmatheus.com/2015/07/09/a-crucificacao-e-a-democracia/> | cidadania, cultura, democracia, direito, direito-constitucional-2, politica, teoria-juridica, teoria-politica | cristo, crucificacao, democracia-critica, direitos, direitos-fundamentais, direitos-humanos, ditadura, gustavo-zagrebelsky, maioria, meios-de-comunicacao, midia, minoria, minorias, paixao-de-cristo, pilatos, processo-criminal, vontade-da-maioria, vontade-do-povo, vontade-popular, voz-de-deus, zagrebelsky |
| 177076 | post | 2015-07-22 | Mais um livro digital disponibilizado gratuitamente | mais-um-livro-digital-disponibilizado-gratuitamente | <https://profmatheus.com/2015/07/22/mais-um-livro-digital-disponibilizado-gratuitamente/> | cidadania, cultura, democracia, direito-constitucional-2, educacao, teoria-politica | anais, congresso-luso-brasileiro, direito, direito-ambiental, direito-civil, direito-constitucional, direito-do-trabalho, estudos-luso-brasileiro, eventos, ii-congresso-luso-brasileiro, livro-digital, livros, maneira-gratuita, nelb, nucleo-de-estudos-luso-brasileiro, palestras, pesquisa-cientifica, segunda-guerra-mundial, tarefa-fundamental |
| 177081 | post | 2015-08-06 | Sobre as coligações partidárias no Brasil | sobre-as-coligacoes-partidarias-no-brasil | <https://profmatheus.com/2015/08/06/sobre-as-coligacoes-partidarias-no-brasil/> | democracia, direito, direito-constitucional-2, direito-eleitoral-2, educacao, eleicoes, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | cidadania, cidadao, cidadao-brasileiro, coligacoes, coligacoes-partidarias, constituicao, constituicao-brasileira, constituicao-federal, direito-constitucional, direito-eleitoral, disciplina-partidaria, eleitor, eleitorado, estudos-eleitorais, fidelidade-partidaria, inconstitucionalidade, justica-eleitoral, legislacao-eleitoral, partido-politico, partidos-politicos, processo-eleitoral, quociente-eleitoral, quociente-partidario, representacao, representatividade, sistema-eleitoral, sistema-partidario, sufragio-eleitoral, tribunal-superior-eleitoral |
| 177087 | post | 2015-08-10 | Samba da política doida | samba-da-politica-doida | <https://profmatheus.com/2015/08/10/samba-da-politica-doida/> | cidadania, democracia, partidos-politicos, politica | agu, corrupcao, cunha, dilma, dilma-rousseff, eduardo-cunha, lava-jato, ministerio-publico, pmdb, policia-federal, psdb, pt, tribunal-de-contas-da-uniao |
| 177084 | post | 2015-08-11 | Você conhece o sistema eleitoral brasileiro? | voce-conhece-o-sistema-eleitoral-brasileiro | <https://profmatheus.com/2015/08/11/voce-conhece-o-sistema-eleitoral-brasileiro/> | democracia, direito-constitucional-2, direito-eleitoral-2, eleicoes, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | accountability, cidadania, cidadao, codigo-eleitoral, direito-eleitoral, eleitor, eleitorado, legislacao-eleitoral, partido-politico, partidos-politicos, pesquisa-cientifica, pesquisa-de-campo, pesquisas-eleitorais, processo-eleitoral, quociente-eleitoral, reforma-eleitoral, representacao, representatividade, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-politico, sistema-proporcional |
| 177090 | post | 2015-09-03 | Livro “Aprendendo a votar” gratuito até domingo | livro-aprendendo-a-votar-gratuito-ate-domingo | <https://profmatheus.com/2015/09/03/livro-aprendendo-a-votar-gratuito-ate-domingo/> | cidadania, cultura, democracia, direito-constitucional-2, direito-eleitoral-2, eleicoes, eleicoes-2014, imoralidade, liberalismo, participacao-politica, politica, reforma-politica, representacao-politica, teoria-juridica, teoria-politica | aprendendo-a-votar, direito, direito-constitucional, direito-eleitoral, direitos-fundamentais, direitos-politicos, educacao, estado-democratico-de-direito, livro, livro-digital, livros, oposicao, partidos-politicos, representacao, representatividade, sistema-eleitoral, sistema-majoritario, sistema-partidario, sistema-proporcional |
| 177095 | post | 2015-10-20 | A eleição em lista fechada | a-eleicao-em-lista-fechada | <https://profmatheus.com/2015/10/20/a-eleicao-em-lista-fechada/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, educacao, participacao-politica, partidos-politicos, politica, representacao-politica, teoria-juridica, teoria-politica | brasil, campanha-eleitoral, direito-eleitoral, eleicao-parlamentar, eleicoes, lista-aberta, lista-fechada, portugal, propaganda-eleitoral, sistema-eleitoral, sistema-partidario, sistema-politico, sistema-proporcional |
| 177103 | post | 2015-10-28 | Uma saúde “tendencialmente gratuita" | uma-saude-tendencialmente-gratuita | <https://profmatheus.com/2015/10/28/uma-saude-tendencialmente-gratuita/> | cidadania, cultura, direito-constitucional-2, direitos-fundamentais, direitos-humanos, teoria-juridica | constituicao, constituicao-brasileira, constituicao-de-portugal, constituicao-federal, constituicao-portuguesa, direito-a-saude, direito-constitucional, saude |
| 177110 | post | 2016-01-21 | Qual a lógica de 1% da população mundial ter a mesma força que os demais 99%? | qual-a-logica-de-1-da-populacao-mundial-ter-a-mesma-forca-que-os-demais-99 | <https://profmatheus.com/2016/01/21/qual-a-logica-de-1-da-populacao-mundial-ter-a-mesma-forca-que-os-demais-99/> | cidadania, cultura, economia, imoralidade, liberalismo | capitalismo, desigualdade, desigualdade-economica, desigualdades-sociais, governo-socialista, idh, indice-de-desenvolvimento-humano, pib, produto-interno-bruto, sistema-capitalista, socialismo |
| 177113 | post | 2016-01-26 | O que significa “totalitarismo”? | o-que-significa-totalitarismo | <https://profmatheus.com/2016/01/26/o-que-significa-totalitarismo/> | autoritarismo, cidadania, democracia, direito, direito-constitucional-2, educacao, imoralidade, midia, participacao-politica, partidos-politicos, politica, teoria-politica | direitos-fundamentais, ditadura, estado, estado-democratico, estado-democratico-de-direito, teoria-geral-do-estado, terror, totalitarismo |
| 177119 | post | 2016-02-03 | “Uma imagem vale mais que mil palavras" | uma-imagem-vale-mais-que-mil-palavras | <https://profmatheus.com/2016/02/03/uma-imagem-vale-mais-que-mil-palavras/> | autoritarismo, cidadania, corrupcao, cultura, democracia, direito, direito-constitucional-2, direitos-humanos, historia, imoralidade, politica, teoria-juridica, teoria-politica | alemanha, auschwitz, birkenau, brzezinka, campo-de-concentracao, campo-de-exterminio, direitos-fundamentais, ditadura, educacao, estado, estado-democratico, estado-democratico-de-direito, holocausto, oswiecim, polonia, sachsenhausen, teoria-geral-do-estado, terror, totalitarismo |
| 177124 | post | 2016-02-11 | Estamos no instagram e no snapchat | estamos-no-instagram-e-no-snapchat | <https://profmatheus.com/2016/02/11/estamos-no-instagram-e-no-snapchat/> | educacao | facebook, instagram, redes-sociais, snapchat, twitter, youtube |
| 177140 | post | 2016-02-15 | “Judiciário intervém porque a política não resolve”, diz associação dos magistrados | judiciario-intervem-porque-a-politica-nao-resolve-diz-associacao-dos-magistrados | <https://profmatheus.com/2016/02/15/judiciario-intervem-porque-a-politica-nao-resolve-diz-associacao-dos-magistrados/> | direito, direito-constitucional-2, politica, teoria-juridica, teoria-politica | ativismo-judicial, executivo, judiciario, legislativo, poder-executivo, poder-judiciario, poder-legislativo, separacao-de-poderes |
| 177129 | post | 2016-02-18 | Evolução histórica do Estado moderno | evolucao-historica-do-estado-moderno | <https://profmatheus.com/2016/02/18/evolucao-historica-do-estado-moderno/> | cidadania, democracia, direito, direito-constitucional-2, direitos-fundamentais, educacao, historia, politica, teoria-juridica, teoria-politica | constitucionalismo, constituicao, constituicao-de-1988, constituicao-federal, direitos-de-primeira-dimensao, direitos-de-primeira-geracao, direitos-de-segunda-dimensao, direitos-de-segunda-geracao, estado, estado-absolutista, estado-liberal, estado-moderno, estado-social, estado-social-e-democratico, hobbes, ideologia, locke, marx, montesquieu, neoconstitucionalismo, rousseau, socialismo |
| 177147 | post | 2016-02-21 | "Uma carta aberta ao Brasil" | uma-carta-aberta-ao-brasil | <https://profmatheus.com/2016/02/21/uma-carta-aberta-ao-brasil/> | cidadania, corrupcao, cultura, democracia, direito, educacao, participacao-politica, politica, representacao-politica | autoritarismo, brasil, carnaval, crise, crise-economica, crise-politica, ditadura, jeitinho, jeitinho-brasileiro |
| 177143 | post | 2016-02-23 | Dica de estudo: QUEM COPIA NÃO ENTENDE! | dica-de-estudo-quem-copia-nao-entende | <https://profmatheus.com/2016/02/23/dica-de-estudo-quem-copia-nao-entende/> | cultura, direito, educacao | aprendizado, conhecimento, dicas-de-estudo, ensino, estudo, estudos, habitos-de-estudo, repeticao, sistema-de-ensino |
| 177153 | post | 2016-03-21 | O gigante ainda precisa acordar | o-gigante-ainda-precisa-acordar | <https://profmatheus.com/2016/03/21/o-gigante-ainda-precisa-acordar/> | cidadania, democracia, direito, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, eleicoes, participacao-politica, politica, reforma-politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | constituicao, direito-constitucional, direito-eleitoral, estado-democratico, estado-democratico-de-direito, impeachment, liberdade, liberdade-de-expressao, manifestacoes, partido-politico, partidos-politicos, poder-politico, povo, representacao, representatividade, vontade-do-povo |
| 177159 | post | 2016-03-23 | Entrevista à Rádio Justiça | entrevista-a-radio-justica | <https://profmatheus.com/2016/03/23/entrevista-a-radio-justica/> | democracia, direito-constitucional-2, direito-eleitoral-2, participacao-politica, partidos-politicos, representacao-politica, teoria-juridica, teoria-politica | direitos-politicos, manifestacoes |
| 177162 | post | 2016-03-24 | Livro "O papel do Direito na solução das demandas contemporâneas" | livro-o-papel-do-direito-na-solucao-das-demandas-contemporaneas | <https://profmatheus.com/2016/03/24/livro-o-papel-do-direito-na-solucao-das-demandas-contemporaneas/> | cidadania, cultura, democracia, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, educacao, meio-ambiente, participacao-politica, partidos-politicos, politica, representacao-politica, teoria-juridica, teoria-politica | direito, direito-ambiental, direito-civil, direito-constitucional, direito-eleitoral, livro, livro-digital, livros |
| 177156 | post | 2016-03-28 | Sobre coligações partidárias no Brasil | sobre-coligacoes-partidarias-no-brasil | <https://profmatheus.com/2016/03/28/sobre-coligacoes-partidarias-no-brasil/> | cidadania, democracia, direito, direito-constitucional-2, direito-eleitoral-2, educacao, eleicoes, participacao-politica, reforma-politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | coligacoes, coligacoes-partidarias, constituicao, constituicao-brasileira, constituicao-federal, inconstitucionalidade, partido-politico, partidos-politicos, representacao, representatividade, soberania-popular |
| 177174 | post | 2016-05-16 | Há salvação quando se aposta no messianismo jurídico? | ha-salvacao-quando-se-aposta-no-messianismo-juridico | <https://profmatheus.com/2016/05/16/ha-salvacao-quando-se-aposta-no-messianismo-juridico/> | autoritarismo, cidadania, cultura, democracia, direito, educacao, midia, participacao-politica, teoria-juridica | messianismo, messianismo-juridico |
| 177178 | post | 2016-05-27 | Nós precisamos falar sobre estupro, cara. | nos-precisamos-falar-sobre-estupro-cara | <https://profmatheus.com/2016/05/27/nos-precisamos-falar-sobre-estupro-cara/> | cidadania, cultura, democracia, direito, direito-constitucional-2, direitos-fundamentais, direitos-humanos, educacao, imoralidade | absurdo |
| 177196 | post | 2016-06-20 | Informações gerais - Curso de Metodologia Científica | informacoes-gerais-curso-de-metodologia-cientifica | <https://profmatheus.com/2016/06/20/informacoes-gerais-curso-de-metodologia-cientifica/> | direito, educacao | metodologia, metodologia-cienitfica |
| 177313 | post | 2017-05-02 | Curso gratuito de Metodologia Científica | curso-gratuito-de-metodologia-cientifica | <https://profmatheus.com/2017/05/02/curso-gratuito-de-metodologia-cientifica/> | educacao, metodologia | aulas-gratuitas, canal-no-youtube, curso, curso-de-metodologia-cientifica, metodologia, metodologia-cientifica, metodologia-de-pesquisa, pesquisa-cientifica |
| 177343 | post | 2017-05-03 | Aula 7 do Curso de Ciência Política | aula-7-curso-de-ciencia-politica | <https://profmatheus.com/2017/05/03/aula-7-curso-de-ciencia-politica/> | ciencia-politica, educacao, politica | canal-no-youtube, ciencia-politica, curso-de-ciencia-politica, estado, governo, gratis, gratuito, politica |
| 177382 | post | 2017-05-04 | O Direito Constitucional e Star Wars | o-direito-constitucional-e-star-wars | <https://profmatheus.com/2017/05/04/o-direito-constitucional-e-star-wars/> | ciencia-politica, democracia, direito, direito-constitucional-2, republica, teoria-juridica, teoria-politica | cass-r-sunstain, constitucional, constituicao, direito-constitucional, star-wars, sunstein |
| 177392 | post | 2017-05-05 | Novo artigo publicado em livro | novo-artigo-publicado-em-livro | <https://profmatheus.com/2017/05/05/novo-artigo-publicado-em-livro/> | ciencia-politica, direito, direitos-fundamentais, direitos-humanos, teoria-juridica | direitos-fundamentais, direitos-humanos, europa, sistema-multinivel, tribunal-constitucional, tribunal-de-justica-da-uniao-europeia, tribunal-europeu-dos-direitos-do-homem |
| 177399 | post | 2017-05-07 | Novo logotipo | novo-logotipo | <https://profmatheus.com/2017/05/07/novo-logotipo/> | sobre | instagram, logotipo, novo-logotipo, prof-matheus-passos, twitter, youtube |
| 177404 | post | 2017-05-08 | Eleições na França e a democracia contemporânea | eleicoes-na-franca-e-a-democracia-contemporanea | <https://profmatheus.com/2017/05/08/eleicoes-na-franca-e-a-democracia-contemporanea/> | autoritarismo, cidadania, ciencia-politica, democracia, direito, direito-constitucional-2, eleicoes, participacao-politica, partidos-politicos, politica, teoria-juridica, teoria-politica | cidadao, democracia, eleicoes, europa, franca, le-pen, liberdade-de-expressao, macron, partidos-politicos, regras, regras-de-procedimento, regras-democraticas, uniao-europeia, valores, valores-democraticos |
| 177407 | post | 2017-05-10 | Imigração e terrorismo na Europa | imigracao-e-terrorismo-na-europa | <https://profmatheus.com/2017/05/10/imigracao-e-terrorismo-na-europa/> | politica | — |
| 177425 | post | 2017-05-11 | Os aparelhos ideológicos do Estado | os-aparelhos-ideologicos-do-estado-2 | <https://profmatheus.com/2017/05/11/os-aparelhos-ideologicos-do-estado-2/> | cidadania, ciencia-politica, democracia, direito-constitucional-2, historia, infraestrutura, participacao-politica, teoria-politica | althusser, aparelhos-ideologicos-do-estado, capitalismo, classe-dirigente, desigualdades-sociais, estado, liberalismo, liberdade, louis-althusser, socialismo, teoria-politica |
| 177433 | post | 2017-05-12 | Publicação de artigo científico na Revista CAPP | publicacao-de-artigo-cientifico-na-revista-capp | <https://profmatheus.com/2017/05/12/publicacao-de-artigo-cientifico-na-revista-capp/> | direito, direito-constitucional-2, direitos-fundamentais, direitos-humanos, educacao, meio-ambiente, teoria-juridica | artigo, artigo-cientifico, cidadania, direito-constitucional, lisboa, meio-ambiente, participacao, publicacao, publicacao-academica |
| 177438 | post | 2017-05-16 | Curso gratuito de Ciência Política | curso-gratuito-de-ciencia-politica | <https://profmatheus.com/2017/05/16/curso-gratuito-de-ciencia-politica/> | ciencia-politica, democracia, educacao, oposicao, participacao-politica, partidos-politicos, politica, reforma-politica, representacao-politica, sistema-eleitoral, teoria-politica | autoridade, autoritarismo, ciencia-politica, congresso-nacional, democracia, ditadura, estado, estado-democratico, estado-democratico-de-direito, estado-moderno, executivo, formas-de-governo, governo, judiciario, legislativo, legitimidade, parlamentarismo, poder, poder-executivo, poder-judiciario, poder-legislativo, politica, presidencialismo, representacao, sistema-eleitoral, sistema-partidario, totalitarismo, youtube |
| 177442 | post | 2017-05-18 | Descrença com democracia e o populismo | descrenca-com-democracia-e-o-populismo | <https://profmatheus.com/2017/05/18/descrenca-com-democracia-e-o-populismo/> | autoritarismo, ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, participacao-politica, partidos-politicos, politica, representacao-politica, sistema-eleitoral | autoritario, autoritarismo, democracia, ditadura, erdogan, estado-democratico-de-direito, estados-unidos, franca, governanca, larry-diamond, le-pen, maduro, populismo, putin, russia, trump, turquia, valores-democraticos, venezuela |
| 177444 | post | 2017-05-18 | “Me explica o que está acontecendo” | me-explica-o-que-esta-acontecendo | <https://profmatheus.com/2017/05/18/me-explica-o-que-esta-acontecendo/> | cidadania, democracia, educacao, politica | brasil, corrupcao, democracia, estado-democratico-de-direito, michel-temer, presidencia-da-republica, presidente, temer, valores-democraticos |
| 177447 | post | 2017-05-21 | Diretas já? | diretas-ja | <https://profmatheus.com/2017/05/21/diretas-ja/> | cidadania, ciencia-politica, corrupcao, democracia, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, eleicoes, oposicao, participacao-politica, partidos-politicos, politica, representacao-politica, republica, sistema-eleitoral, teoria-juridica, teoria-politica | bobbio, campanha-eleitoral, congresso-nacional, constituicao, democracia, direito-constitucional, direito-eleitoral, ditadura, eleicao-presidencial, eleicoes, eleicoes-diretas, eleicoes-indiretas, estado-democratico, estado-democratico-de-direito, norberto-bobbio, partidos-politicos, representacao, sistema-eleitoral, sistema-partidario, tribunal-superior-eleitoral |
| 177452 | post | 2017-05-24 | A Lei de Nacionalidade Portuguesa | a-lei-de-nacionalidade-portuguesa | <https://profmatheus.com/2017/05/24/a-lei-de-nacionalidade-portuguesa/> | cidadania, direito | brasil, emellin-de-oliveira, emigracao, imigracao, lei-de-nacionalidade-portuguesa, migracao, portugal, vanessa-bueno |
| 177459 | post | 2017-05-25 | Afinal, o que é democracia? | afinal-o-que-e-democracia | <https://profmatheus.com/2017/05/25/afinal-o-que-e-democracia/> | politica | — |
| 177455 | post | 2017-05-26 | O que são Smart Cities? | o-que-sao-smart-cities | <https://profmatheus.com/2017/05/26/o-que-sao-smart-cities/> | cidadania, direito, direito-constitucional-2, educacao, meio-ambiente, teoria-juridica | cidades-sustentaveis, constitucional, direito-ambiental, direito-constitucional, direito-eleitoral, smart-cities, sustentabilidade |
| 177474 | post | 2017-05-27 | Ilegalidade é ilegalidade - Lenio Streck | ilegalidade-e-ilegalidade-lenio-streck | <https://profmatheus.com/2017/05/27/ilegalidade-e-ilegalidade-lenio-streck/> | autoritarismo, cidadania, cultura, democracia, direito, teoria-juridica, teoria-politica | autoritarismo, democracia, ditadura, estado-democratico-de-direito, estado-policial, totalitarismo |
| 177478 | post | 2017-05-27 | Novamente, sobre eleições | novamente-sobre-eleicoes | <https://profmatheus.com/2017/05/27/novamente-sobre-eleicoes/> | cidadania, ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, eleicoes, participacao-politica, partidos-politicos, politica, representacao-politica, teoria-juridica, teoria-politica | constituicao, crise, crise-institucional, democracia, democracia-direta, democracia-indireta, eleicoes-diretas, eleicoes-indiretas, impeachment, renuncia |
| 177483 | post | 2017-05-30 | Em breve eBooks gratuitos | em-breve-ebooks-gratuitos | <https://profmatheus.com/2017/05/30/em-breve-ebooks-gratuitos/> | cidadania, ciencia-politica, cultura, democracia, direito, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, direitos-politicos, educacao, eleicoes, participacao-politica, partidos-politicos, politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | ebook, ebooks, livro, livro-digital, livros, sistema-eleitoral, sistema-majoritario, sistema-proporcional, voto-anulavel, voto-em-branco, voto-nulo, votos |
| 177492 | post | 2017-05-31 | A arte imita a vida | a-arte-imita-a-vida | <https://profmatheus.com/2017/05/31/a-arte-imita-a-vida/> | cidadania, ciencia-politica, democracia, midia, teoria-juridica, teoria-politica | democracia, estado, frank, frank-underwood, house-of-cards, sociedade-civil, totalitarismo, underwood |
| 177496 | post | 2017-06-01 | A vida imita a arte | a-vida-imita-a-arte | <https://profmatheus.com/2017/06/01/a-vida-imita-a-arte/> | cidadania, democracia, direito-constitucional-2, imoralidade | camara-de-vereadores, cidadania, cidadao, constituicao, eficiencia, imoralidade, moralidade, publicidade, recife, vereador |
| 177500 | post | 2017-06-02 | eBook gratuito - aproveite! | ebook-gratuito-aproveite | <https://profmatheus.com/2017/06/02/ebook-gratuito-aproveite/> | ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, direitos-politicos, economia, participacao-politica, partidos-politicos, politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | sistema-eleitoral, sistema-majoritario, sistema-politico, sistema-proporcional, voto-anulavel, voto-em-branco, voto-nulo |
| 177508 | post | 2017-06-05 | Estudar em Portugal | estudar-em-portugal | <https://profmatheus.com/2017/06/05/estudar-em-portugal/> | educacao | direito, doutorado, doutoramento, estudos, lisboa, mestrado, portugal, uniao-europeia, universidade-de-lisboa, universidade-nova-de-lisboa |
| 177511 | post | 2017-06-06 | A política como vocação | a-politica-como-vocacao | <https://profmatheus.com/2017/06/06/a-politica-como-vocacao/> | cidadania, ciencia-politica, democracia, direito-constitucional-2, teoria-politica | autoridade, carisma, dominacao, estado, legitimidade, max-weber, poder, politica, vocacao, weber |
| 177505 | post | 2017-06-09 | Mais um eBook disponível gratuitamente | mais-um-ebook-disponivel-gratuitamente | <https://profmatheus.com/2017/06/09/mais-um-ebook-disponivel-gratuitamente/> | ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, direitos-politicos, educacao, participacao-politica, partidos-politicos, politica, reforma-politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | ebook, ebooks, quociente-eleitoral, quociente-partidario, sistema-eleitoral, sistema-majoritario, sistema-politico, sistema-proporcional, voto-em-branco, voto-nulo |
| 177516 | post | 2017-06-12 | Novo episódio da série Estudar em Portugal | novo-episodio-da-serie-estudar-em-portugal | <https://profmatheus.com/2017/06/12/novo-episodio-da-serie-estudar-em-portugal/> | educacao | direito, doutorado, doutoramento, estudos, lisboa, mestrado, portugal, uniao-europeia, universidade-de-lisboa, universidade-nova-de-lisboa |
| 177519 | post | 2017-06-14 | O mínimo social e a reserva do possível | o-minimo-social-e-a-reserva-do-possivel | <https://profmatheus.com/2017/06/14/o-minimo-social-e-a-reserva-do-possivel/> | direito-constitucional-2, direitos-fundamentais, direitos-humanos, educacao, teoria-juridica | dignidade, dignidade-humana, direitos-fundamentais, direitos-humanos, direitos-individuais, direitos-sociais, minimo-existencial, minimo-social, reserva-do-possivel |
| 177527 | post | 2017-06-16 | Ativismo judicial e direitos fundamentais | ativismo-judicial-e-direitos-fundamentais | <https://profmatheus.com/2017/06/16/ativismo-judicial-e-direitos-fundamentais/> | democracia, direito, direito-constitucional-2, direitos-fundamentais, educacao, metodologia, teoria-juridica, teoria-politica | ativismo-judicial, direitos-fundamentais, direitos-humanos, executivo, judiciario, legislativo, nivel-de-protecao, poder-executivo, poder-judiciario, poder-legislativo, separacao-de-poderes, youtube |
| 177531 | post | 2017-06-19 | Thomas Hobbes e tatuagens | thomas-hobbes-e-tatuagens | <https://profmatheus.com/2017/06/19/thomas-hobbes-e-tatuagens/> | cidadania, direito, direitos-fundamentais, direitos-humanos, imoralidade, politica, teoria-juridica, teoria-politica | absolutismo, contrato, contrato-social, ditadura, estado, estado-absolutista, estado-de-natureza, estado-de-sociedade, estado-democratico, estado-democratico-de-direito, hobbes, seguranca, tatuagem, thomas-hobbes |
| 177534 | post | 2017-06-20 | Estudar em Portugal: terceiro episódio | estudar-em-portugal-terceiro-episodio | <https://profmatheus.com/2017/06/20/estudar-em-portugal-terceiro-episodio/> | educacao | direito, doutorado, doutoramento, estudos, lisboa, mestrado, portugal, uniao-europeia, universidade-de-lisboa, universidade-nova-de-lisboa |
| 177537 | post | 2017-06-21 | Parlamentarismo e Presidencialismo | parlamentarismo-e-presidencialismo | <https://profmatheus.com/2017/06/21/parlamentarismo-e-presidencialismo/> | ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, educacao, teoria-juridica, teoria-politica | formas-de-governo, parlamentarismo, presidencialismo, semipresidencialismo, sistemas-de-governo |
| 177545 | post | 2017-06-26 | Maquiavel e o TSE | maquiavel-e-o-tse | <https://profmatheus.com/2017/06/26/maquiavel-e-o-tse/> | imoralidade, teoria-juridica, teoria-politica | balinha-de-menta, fortuna, maquiavel, oportunidade, sabedoria, tribunal-superior-eleitoral, tse, virtu |
| 177556 | post | 2017-06-29 | O choro de Montesquieu e dos Federalistas | o-choro-de-montesquieu-e-dos-federalistas | <https://profmatheus.com/2017/06/29/o-choro-de-montesquieu-e-dos-federalistas/> | autoritarismo, ciencia-politica, democracia, direito-constitucional-2, federalismo, reforma-politica, teoria-juridica, teoria-politica | montesquieu, os-artigos-federalistas, os-federalistas, presidencia-da-republica, presidente, separacao-de-poderes, stf, supremo-tribunal-federal |
| 177560 | post | 2017-07-03 | O (velho) debate sobre direita e esquerda | o-velho-debate-sobre-direita-e-esquerda | <https://profmatheus.com/2017/07/03/o-velho-debate-sobre-direita-e-esquerda/> | cidadania, ciencia-politica, educacao, partidos-politicos, politica, teoria-politica | bobbio, capitalismo, comunismo, direita, esquerda, estados-unidos, eua, guerra-fria, ideologia, ideologias, norberto-bobbio, partidos-politicos, revolucao-francesa, socialismo, uniao-sovietica, urss |
| 177565 | post | 2017-07-05 | O Homem-Aranha e as minorias | o-homem-aranha-e-as-minorias | <https://profmatheus.com/2017/07/05/o-homem-aranha-e-as-minorias/> | cidadania, cultura, representacao-politica | bonitos, brancos, cinema, exploracao, feios, homem-aranha, inteligentes, maniqueismo, marvel, minorias, negros, peter-parker, pobres, quadrinhos |
| 177568 | post | 2017-07-06 | A democracia como conceito fundamental do Estado contemporâneo | a-democracia-como-conceito-fundamental-do-estado-contemporaneo | <https://profmatheus.com/2017/07/06/a-democracia-como-conceito-fundamental-do-estado-contemporaneo/> | cidadania, ciencia-politica, democracia, direito, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, direitos-humanos, direitos-politicos, educacao, participacao-politica, partidos-politicos, politica, representacao-politica, teoria-juridica, teoria-politica | autoritarismo, democracia, democracia-elitista, democracia-formal, democracia-liberal, democracia-material, democracia-social, democracia-socialista, democracia-substancial, ditadura, estado-liberal, liberalismo, revolucao, revolucao-americana-de-1776, revolucao-francesa, totalitarismo |
| 177571 | post | 2017-07-07 | O reconhecimento da diversidade | o-reconhecimento-da-diversidade | <https://profmatheus.com/2017/07/07/o-reconhecimento-da-diversidade/> | ciencia-politica, democracia, direito-constitucional-2, direitos-fundamentais, direitos-humanos, educacao | aceitacao, brasil, canada, democracia, democraticidade, direitos-fundamentais, direitos-humanos, diversidade, lgbtq, parada-gay, pride-parade, reconhecimento, tolerancia |
| 177574 | post | 2017-07-10 | O surgimento do Estado para Thomas Hobbes | o-surgimento-do-estado-para-thomas-hobbes | <https://profmatheus.com/2017/07/10/o-surgimento-do-estado-para-thomas-hobbes/> | ciencia-politica, democracia, educacao, teoria-politica | absolutismo, coletividade, contrato-social, democracia, estado, estado-absoluto, estado-de-natureza, estado-de-sociedade, estado-democratico, estado-democratico-de-direito, estado-moderno, hobbes, igualdade, liberdade, thomas-hobbes |
| 177578 | post | 2017-07-11 | Você vai perder seu emprego? | voce-vai-perder-seu-emprego | <https://profmatheus.com/2017/07/11/voce-vai-perder-seu-emprego/> | cidadania, economia, educacao, politica | automacao, cidadania, civismo, educacao, empregabilidade, emprego, politica, tecnologia |
| 177581 | post | 2017-07-13 | Votações democráticas pelo celular | votacoes-democraticas-pelo-celular | <https://profmatheus.com/2017/07/13/votacoes-democraticas-pelo-celular/> | cidadania, democracia, direito-constitucional-2, direito-eleitoral-2, eleicoes, participacao-politica, politica | democracia, democracia-digital, democracia-direta, governabilidade, participacao, participacao-politica, representacao, representatividade, votacoes-pelo-celular |
| 177590 | post | 2017-07-17 | John Locke e o Estado liberal | john-locke-e-o-estado-liberal | <https://profmatheus.com/2017/07/17/john-locke-e-o-estado-liberal/> | ciencia-politica, democracia, direito, direito-constitucional-2, liberalismo, politica, representacao-politica, teoria-politica | absolutismo, coletividade, contrato-social, democracia, estado, estado-absoluto, estado-de-natureza, estado-de-sociedade, estado-democratico, estado-democratico-de-direito, estado-liberal, estado-moderno, hobbes, igualdade, john-locke, liberalismo, liberdade, locke, thomas-hobbes |
| 177605 | post | 2017-07-18 | O parlamentarismo no Brasil | o-parlamentarismo-no-brasil | <https://profmatheus.com/2017/07/18/o-parlamentarismo-no-brasil/> | cidadania, ciencia-politica, democracia, direito, direito-constitucional-2, direito-eleitoral-2, participacao-politica, partidos-politicos, politica, reforma-politica, representacao-politica, sistema-eleitoral, teoria-juridica, teoria-politica | disciplina-partidaria, fidelidade-partidaria, formas-de-governo, lista-aberta, lista-fechada, parlamentarismo, partidos-politicos, presidencialismo, semipresidencialismo, sistema-eleitoral, sistema-partidario, voto-distrital, voto-distrital-misto |
| 177610 | post | 2017-07-20 | Curso básico de Ciência Política | curso-basico-de-ciencia-politica | <https://profmatheus.com/2017/07/20/curso-basico-de-ciencia-politica/> | ciencia-politica, democracia, educacao, participacao-politica, partidos-politicos, politica, teoria-politica | autoridade, autoritarismo, ciencia-politica, curso-basico-de-ciencia-politica, democracia, ditadura, estado, estado-moderno, formas-de-governo, governo, livro, livro-digital, livros, parlamentarismo, poder, politica, presidencialismo, semipresidencialismo, totalitarismo |
| 177595 | post | 2017-07-24 | A separação de poderes para Montesquieu | a-separacao-de-poderes-para-montesquieu | <https://profmatheus.com/2017/07/24/a-separacao-de-poderes-para-montesquieu/> | ciencia-politica, democracia, direito-constitucional-2, liberalismo, oposicao, politica, teoria-juridica, teoria-politica | absolutismo, coletividade, contrato-social, democracia, distribuicao-de-funcoes, distribuicao-de-poderes, estado, estado-absoluto, estado-democratico, estado-democratico-de-direito, estado-liberal, estado-moderno, executivo, federalismo, hobbes, igualdade, john-locke, judiciario, legislativo, liberalismo, liberdade, locke, montesquieu, poder-executivo, poder-judiciario, poder-legislativo, revolucao-francesa, separacao-de-poderes, thomas-hobbes |
| 177613 | post | 2017-07-26 | Os Contratualistas e o Estado moderno | os-contratualistas-e-o-estado-moderno | <https://profmatheus.com/2017/07/26/os-contratualistas-e-o-estado-moderno/> | ciencia-politica, teoria-juridica, teoria-politica | bem-comum, contrato-social, contratualismo, direito-positivo, direitos-naturais, estado-de-natureza, estado-de-sociedade, estado-moderno, hobbes, hobbes-absolutismo, hobbes-ciencia-politica, hobbes-contrato-social, hobbes-direito, hobbes-direito-natural, hobbes-estado, hobbes-leviata, hobbes-locke-rousseau, hobbes-politica, hobbes-resumo, hobbesianismo, hobbesiano, john-locke, locke, pacto-social, rousseau, sociedade-civil, thomas-hobbes |
| 177617 | post | 2017-07-28 | As funções constitucionais do STF | as-funcoes-constitucionais-do-stf | <https://profmatheus.com/2017/07/28/as-funcoes-constitucionais-do-stf/> | direito-constitucional-2, teoria-juridica, teoria-politica | constituicao, constituicao-de-1988, constituicao-federal, golpe-de-estado, golpe-militar, golpe-militar-de-1964, republica, stf, supremo-tribunal-federal |
| 177598 | post | 2017-07-31 | A separação de poderes para Os Federalistas | a-separacao-de-poderes-para-os-federalistas | <https://profmatheus.com/2017/07/31/a-separacao-de-poderes-para-os-federalistas/> | ciencia-politica, democracia, direito-constitucional-2, federalismo, oposicao, politica, republica, teoria-juridica, teoria-politica | absolutismo, alexander-hamilton, coletividade, contrato-social, democracia, distribuicao-de-funcoes, distribuicao-de-poderes, estado, estado-absoluto, estado-democratico, estado-democratico-de-direito, estado-liberal, estado-moderno, executivo, federalismo, hobbes, igualdade, independencia-americana, james-madison, john-jay, john-locke, judiciario, legislativo, liberalismo, liberdade, locke, montesquieu, os-artigos-federalistas, os-federalistas, poder-executivo, poder-judiciario, poder-legislativo, revolucao-americana, revolucao-francesa, separacao-de-poderes, thomas-hobbes |
| 177622 | post | 2017-08-02 | O que significa ativismo judicial | o-que-significa-ativismo-judicial | <https://profmatheus.com/2017/08/02/o-que-significa-ativismo-judicial/> | democracia, direito-constitucional-2, politica, teoria-juridica, teoria-politica | ativismo-judicial, constituicao, constituicao-brasileira, constituicao-de-1988, constituicao-federal, federalismo, judiciario, liberdade, liberdade-individual, poder-judiciario, stf, supremo-tribunal-federal |
| 177639 | post | 2017-08-03 | Um novo semestre letivo começa | um-novo-semestre-letivo-comeca | <https://profmatheus.com/2017/08/03/um-novo-semestre-letivo-comeca/> | educacao | apresentacao, aulas, semestre-letivo |
| 177627 | post | 2017-08-04 | Aspectos gerais da democracia contemporânea | aspectos-gerais-da-democracia-contemporanea | <https://profmatheus.com/2017/08/04/aspectos-gerais-da-democracia-contemporanea/> | ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, direitos-fundamentais, direitos-politicos, oposicao, participacao-politica, politica, teoria-juridica, teoria-politica | democracia, democracia-direta, democracia-elitista, democracia-formal, democracia-indireta, democracia-liberal, democracia-material, democracia-social, democracia-substancial |
| 177635 | post | 2017-08-07 | Os fins não justificam os meios | os-fins-nao-justificam-os-meios | <https://profmatheus.com/2017/08/07/os-fins-nao-justificam-os-meios/> | autoritarismo, democracia, direito-constitucional-2, politica, republica, teoria-juridica, teoria-politica | autoritario, autoritarismo, estado, estado-contemporaneo, estado-democratico, estado-democratico-de-direito, estado-moderno, maquiavel |
| 177649 | post | 2017-08-09 | O Contratualismo em 7 Minutos | o-contratualismo-em-7-minutos | <https://profmatheus.com/2017/08/09/o-contratualismo-em-7-minutos/> | autoritarismo, ciencia-politica, democracia, participacao-politica, teoria-politica | contrato-social, contratualismo, contratualistas, estado-de-natureza, estado-de-sociedade, estado-moderno, hobbes, jean-jacques-rousseau, john-locke, locke, rousseau, thomas-hobbes |
| 177653 | post | 2017-08-11 | O contrato social em Thomas Hobbes | o-contrato-social-em-thomas-hobbes | <https://profmatheus.com/2017/08/11/o-contrato-social-em-thomas-hobbes/> | autoritarismo, ciencia-politica, democracia, liberalismo, teoria-juridica, teoria-politica | bem-comum, contrato-social, contratualismo, direito-positivo, direitos-naturais, estado-de-natureza, estado-de-sociedade, estado-moderno, governo-civil, hobbes, hobbes-ciencia-politica, hobbes-contrato-social, hobbes-direito, hobbes-direito-natural, hobbes-estado, hobbes-locke-rousseau, hobbes-politica, hobbes-resumo, jean-jacques-rousseau, john-locke, leviata, liberalismo, locke, locke-ciencia-politica, locke-contrato-social, locke-direito, locke-direito-natural, locke-estado, locke-politica, locke-resumo, pacto-social, rousseau, rousseau-ciencia-politica, rousseau-contrato-social, rousseau-direito, rousseau-direito-natural, rousseau-estado, rousseau-politica, rousseau-resumo, segundo-tratado-sobre-o-governo-civil, sociedade-civil, thomas-hobbes |
| 177656 | post | 2017-08-14 | Por que o eleitor deve mudar a forma de votar | por-que-o-eleitor-deve-mudar-forma-de-votar-2 | <https://profmatheus.com/2017/08/14/por-que-o-eleitor-deve-mudar-forma-de-votar-2/> | cidadania, ciencia-politica, democracia, direito-constitucional-2, direito-eleitoral-2, participacao-politica, partidos-politicos, representacao-politica, teoria-juridica, teoria-politica | cidadaos, clientelismo, dever-fundamental, participacao, participacao-politica, partidos-politicos, paternalismo, representantes, sistema-eleitoral |
| 177660 | post | 2017-08-17 | Os tipos puros de ação social | os-tipos-puros-de-acao-social | <https://profmatheus.com/2017/08/17/os-tipos-puros-de-acao-social/> | metodologia | acao-social, legitimidade, max-weber, relacao-social, sociologia, tipos-puros, weber |
| 177663 | post | 2017-08-18 | Democracia na Grécia antiga | democracia-na-grecia-antiga | <https://profmatheus.com/2017/08/18/democracia-na-grecia-antiga/> | ciencia-politica, democracia, historia, participacao-politica, representacao-politica, teoria-politica | assembleia-popular, cidadaos, democracia, eleitos, grecia, hanna-pitkin, pitkin, representacao |
| 177669 | post | 2017-08-21 | Sobre o ensino jurídico português (I) | sobre-o-ensino-juridico-portugues-i | <https://profmatheus.com/2017/08/21/sobre-o-ensino-juridico-portugues-i/> | educacao, teoria-juridica | ensino-juridico, portugal |
| 177672 | post | 2017-08-23 | Sobre o ensino jurídico português (II) | sobre-o-ensino-juridico-portugues-ii | <https://profmatheus.com/2017/08/23/sobre-o-ensino-juridico-portugues-ii/> | educacao, teoria-juridica | ensino-juridico, portugal |
| 177724 | post | 2017-08-24 | Parceria com YouTube e Google Brasil | parceria-com-youtube-e-google-brasil | <https://profmatheus.com/2017/08/24/parceria-com-youtube-e-google-brasil/> | cidadania | bullying, google-brasil, youtube |
| 177675 | post | 2017-08-25 | Sobre o ensino jurídico português (III) | sobre-o-ensino-juridico-portugues-iii | <https://profmatheus.com/2017/08/25/sobre-o-ensino-juridico-portugues-iii/> | educacao, teoria-juridica | ensino-juridico, portugal |
| 177678 | post | 2017-08-28 | Nova série sobre Teoria Política Contemporânea | nova-serie-sobre-teoria-politica-contemporanea | <https://profmatheus.com/2017/08/28/nova-serie-sobre-teoria-politica-contemporanea/> | ciencia-politica | teoria-politica-contemporanea |
| 177681 | post | 2017-08-30 | Problemas estruturais do Estado capitalista | problemas-estruturais-do-estado-capitalista | <https://profmatheus.com/2017/08/30/problemas-estruturais-do-estado-capitalista/> | ciencia-politica | teoria-politica-contemporanea |
| 177684 | post | 2017-09-01 | Resumo do texto Política e Mercado | resumo-do-texto-politica-e-mercado | <https://profmatheus.com/2017/09/01/resumo-do-texto-politica-e-mercado/> | ciencia-politica | teoria-politica-contemporanea |
| 177687 | post | 2017-09-04 | Veja os mitos da globalização | veja-os-mitos-da-globalizacao | <https://profmatheus.com/2017/09/04/veja-os-mitos-da-globalizacao/> | ciencia-politica | teoria-politica-contemporanea |
| 177690 | post | 2017-09-06 | Veja o texto A Sociedade Globalizada | veja-o-texto-a-sociedade-globalizada | <https://profmatheus.com/2017/09/06/veja-o-texto-a-sociedade-globalizada/> | ciencia-politica | teoria-politica-contemporanea |
| 177693 | post | 2017-09-08 | Veja o texto A Elite do Poder | veja-o-texto-a-elite-do-poder | <https://profmatheus.com/2017/09/08/veja-o-texto-a-elite-do-poder/> | ciencia-politica | teoria-politica-contemporanea |
| 177696 | post | 2017-09-11 | As elites e o uso da força na sociedade | as-elites-e-o-uso-da-forca-na-sociedade | <https://profmatheus.com/2017/09/11/as-elites-e-o-uso-da-forca-na-sociedade/> | ciencia-politica | teoria-politica-contemporanea |
| 177709 | post | 2017-09-13 | Globalização, neoliberalismo e reforma do Estado | globalizacao-neoliberalismo-e-reforma-do-estado | <https://profmatheus.com/2017/09/13/globalizacao-neoliberalismo-e-reforma-do-estado/> | ciencia-politica | teoria-politica-contemporanea |
| 177721 | post | 2017-09-15 | Texto A lógica da ação coletiva | texto-a-logica-da-acao-coletiva | <https://profmatheus.com/2017/09/15/texto-a-logica-da-acao-coletiva/> | ciencia-politica | teoria-politica-contemporanea |
| 177718 | post | 2017-09-18 | Capitalismo e social democracia | capitalismo-e-social-democracia | <https://profmatheus.com/2017/09/18/capitalismo-e-social-democracia/> | ciencia-politica | teoria-politica-contemporanea |
| 177715 | post | 2017-09-20 | Capitalismo, socialismo e democracia | capitalismo-socialismo-e-democracia | <https://profmatheus.com/2017/09/20/capitalismo-socialismo-e-democracia/> | ciencia-politica | teoria-politica-contemporanea |
| 177712 | post | 2017-09-22 | Escolha individual em eleições e o mercado | escolha-individual-em-eleicoes-e-o-mercado | <https://profmatheus.com/2017/09/22/escolha-individual-em-eleicoes-e-o-mercado/> | ciencia-politica | teoria-politica-contemporanea |
| 177706 | post | 2017-09-25 | O Estado na sociedade capitalista | o-estado-na-sociedade-capitalista | <https://profmatheus.com/2017/09/25/o-estado-na-sociedade-capitalista/> | ciencia-politica | teoria-politica-contemporanea |
| 177703 | post | 2017-09-27 | O Estado, o poder e o socialismo | o-estado-o-poder-e-o-socialismo | <https://profmatheus.com/2017/09/27/o-estado-o-poder-e-o-socialismo/> | ciencia-politica | teoria-politica-contemporanea |
| 177700 | post | 2017-09-29 | O Manifesto Comunista de Karl Marx | o-manifesto-comunista-de-karl-marx | <https://profmatheus.com/2017/09/29/o-manifesto-comunista-de-karl-marx/> | ciencia-politica | teoria-politica-contemporanea |
| 177978 | post | 2018-05-14 | Material de acompanhamento de Maquiavel | material-de-acompanhamento-de-maquiavel | <https://profmatheus.com/2018/05/14/material-de-acompanhamento-de-maquiavel/> | ciencia-politica, educacao | ciencia-politica, ebook, estado, estado-moderno, maquiavel, politica |
| 178057 | post | 2018-06-22 | Dando início a uma nova fase | dando-inicio-a-uma-nova-fase | <https://profmatheus.com/2018/06/22/dando-inicio-a-uma-nova-fase/> | direito, technolawpt, tecnologia | direito, technolawpt, tecnologia |
| 178063 | post | 2018-06-25 | O atraso digital do Brasil | o-atraso-digital-do-brasil | <https://profmatheus.com/2018/06/25/o-atraso-digital-do-brasil/> | direito, technolawpt, tecnologia | atraso-digital, certificado-digital, e-residency, serpro, technolawpt |
| 178086 | post | 2018-06-26 | Como ganhar um curso sobre regras da ABNT | como-ganhar-um-curso-sobre-regras-da-abnt | <https://profmatheus.com/2018/06/26/como-ganhar-um-curso-sobre-regras-da-abnt/> | metodologia | abnt, abnt-nbr-15287, normas-da-abnt, regras-da-abnt, sorteio |
| 178074 | post | 2018-06-28 | Como redigir uma regra da ABNT | como-redigir-uma-regra-da-abnt | <https://profmatheus.com/2018/06/28/como-redigir-uma-regra-da-abnt/> | educacao | abnt, consulta-nacional, normalizacao, normas-da-abnt, participacao, regras-da-abnt |
| 178082 | post | 2018-07-02 | Como formatar seu projeto de pesquisa | como-formatar-seu-projeto-de-pesquisa | <https://profmatheus.com/2018/07/02/como-formatar-seu-projeto-de-pesquisa/> | educacao | abnt, abnt-nbr-15287, formatacao, normas-da-abnt, projeto-de-pesquisa, regras-da-abnt, trabalhos-academicos |
| 178103 | post | 2018-07-04 | Atraso digital ou mera má vontade | atraso-digital-ou-mera-ma-vontade | <https://profmatheus.com/2018/07/04/atraso-digital-ou-mera-ma-vontade/> | technolawpt | atraso-digital, certificado-digital, e-residency, ma-vontade, serpro, technolawpt |
| 178113 | post | 2018-07-09 | O jurista e seu conhecimento de tecnologia | o-jurista-e-seu-conhecimento-de-tecnologia | <https://profmatheus.com/2018/07/09/o-jurista-e-seu-conhecimento-de-tecnologia/> | blockchain, protecao-de-dados, technolawpt | blockchain, direito, jurista, technolawpt, tecnologia |
| 178118 | post | 2018-07-11 | República de Malta regulamenta blockchain | republica-de-malta-regulamenta-blockchain | <https://profmatheus.com/2018/07/11/republica-de-malta-regulamenta-blockchain/> | blockchain, technolawpt | blockchain, malta, moedas-digitais, regulacao, regulamentacao, tecnologia, uniao-europeia |
| 178123 | post | 2018-07-14 | Curso ABNT 14724 100% gratuito | curso-abnt-14724-100-gratuito | <https://profmatheus.com/2018/07/14/curso-abnt-14724-100-gratuito/> | educacao, metodologia | abnt, abnt-nbr-14724, curso, formatacao, normas-da-abnt, regras-da-abnt, trabalhos-academicos |
| 178162 | post | 2018-07-16 | Mais um curso GRATUITO sobre a ABNT | mais-um-curso-gratuito-sobre-a-abnt | <https://profmatheus.com/2018/07/16/mais-um-curso-gratuito-sobre-a-abnt/> | educacao, metodologia | abnt, abnt-nbr-12225, abnt-nbr-6032, abnt-nbr-6034, curso, formatacao, normas-da-abnt, regras-da-abnt, trabalhos-academicos |
| 178165 | post | 2018-07-20 | Formate você mesmo seus trabalhos acadêmicos | formate-voce-mesmo-seus-trabalhos-academicos | <https://profmatheus.com/2018/07/20/formate-voce-mesmo-seus-trabalhos-academicos/> | educacao, metodologia | abnt, abnt-nbr-14724, formatacao, normas-da-abnt, regras-da-abnt, trabalhos-academicos |
| 178241 | post | 2018-07-30 | O direito à felicidade e a dignidade humana | o-direito-a-felicidade-e-a-dignidade-humana | <https://profmatheus.com/2018/07/30/o-direito-a-felicidade-e-a-dignidade-humana/> | direito | dignidade-da-pessoa-humana, dignidade-humana, direito-a-felicidade, direitos-fundamentais, direitos-humanos, felicidade |
| 178280 | post | 2018-07-31 | Curso básico de Blockchain e Criptomoedas | curso-basico-de-blockchain-e-criptomoedas | <https://profmatheus.com/2018/07/31/curso-basico-de-blockchain-e-criptomoedas/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178271 | post | 2018-08-01 | Curso GRATUITO sobre normas da ABNT | curso-gratuito-sobre-normas-da-abnt | <https://profmatheus.com/2018/08/01/curso-gratuito-sobre-normas-da-abnt/> | metodologia | abnt, abreviacao, abreviaturas, conclusao, desenvolvimento, formatacao, formatacao-de-trabalhos, formatacao-de-trabalhos-academicos, indice, introducao, metodologia, normas-da-abnt, projeto-de-pesquisa, referencias, referencias-bibliograficas, regras-da-abnt, sumario, trabalho-de-conclusao-de-curso, trabalhos-academicos |
| 178306 | post | 2018-08-02 | Vamos falar sobre a proteção de dados pessoais | vamos-falar-sobre-a-protecao-de-dados-pessoais | <https://profmatheus.com/2018/08/02/vamos-falar-sobre-a-protecao-de-dados-pessoais/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178282 | post | 2018-08-07 | Apresentação do conceito geral de blockchain | apresentacao-do-conceito-geral-de-blockchain | <https://profmatheus.com/2018/08/07/apresentacao-do-conceito-geral-de-blockchain/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178510 | post | 2018-08-09 | Finalmente o lançamento da minha Loja Online | finalmente-o-lancamento-da-minha-loja-online | <https://profmatheus.com/2018/08/09/finalmente-o-lancamento-da-minha-loja-online/> | sobre | loja, loja-online |
| 178286 | post | 2018-08-14 | A blockchain e o algoritmo de hash SHA256 | a-blockchain-e-o-algoritmo-de-hash-sha256 | <https://profmatheus.com/2018/08/14/a-blockchain-e-o-algoritmo-de-hash-sha256/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178353 | post | 2018-08-15 | Relatório de julho de 2018 da campanha no APOIA.se | relatorio-de-julho-de-2018-da-campanha-no-apoia-se | <https://profmatheus.com/2018/08/15/relatorio-de-julho-de-2018-da-campanha-no-apoia-se/> | technolawpt | altcoin, altcoins, apoia-se, autoridade-de-controle, bitcoin, blockchain, btc, campanha-no-apoia-se, chave-privada, chave-publica, consentimento, criptografia, criptomoedas, cryptocurrencies, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, etc, eth, ethereum, ethereum-classic, financiamento-coletivo, financiamento-coletivo-recorrente, gdpr, general-data-protection-regulation, hash, hash-256, interesse-legitimo, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulacao, regulamento-geral-de-protecao-de-dados, rgpd, ripple, seguranca, technolawpt, tecnologia, uniao-europeia, xpr |
| 178302 | post | 2018-08-16 | O conceito de dados pessoais no RGPD | o-conceito-de-dados-pessoais-no-rgpd | <https://profmatheus.com/2018/08/16/o-conceito-de-dados-pessoais-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178288 | post | 2018-08-21 | A blockchain e o livro-razão imutável | a-blockchain-e-o-livro-razao-imutavel | <https://profmatheus.com/2018/08/21/a-blockchain-e-o-livro-razao-imutavel/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178300 | post | 2018-08-23 | A pessoa “identificada” e a “identificável” no RGPD | a-pessoa-identificada-e-a-identificavel-no-rgpd | <https://profmatheus.com/2018/08/23/a-pessoa-identificada-e-a-identificavel-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178290 | post | 2018-08-28 | A blockchain e a rede distribuída P2P | a-blockchain-e-a-rede-distribuida-p2p | <https://profmatheus.com/2018/08/28/a-blockchain-e-a-rede-distribuida-p2p/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178298 | post | 2018-08-30 | Dados “pseudonimizados” e “anonimizados” no RGPD | dados-pseudonimizados-e-anonimizados-no-rgpd | <https://profmatheus.com/2018/08/30/dados-pseudonimizados-e-anonimizados-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178292 | post | 2018-09-04 | A blockchain e o conceito de nonce | a-blockchain-e-o-conceito-de-nonce | <https://profmatheus.com/2018/09/04/a-blockchain-e-o-conceito-de-nonce/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178273 | post | 2018-09-05 | Saiba como formatar seu projeto de pesquisa | saiba-como-formatar-seu-projeto-de-pesquisa | <https://profmatheus.com/2018/09/05/saiba-como-formatar-seu-projeto-de-pesquisa/> | metodologia | abnt, abreviacao, abreviaturas, conclusao, desenvolvimento, formatacao, formatacao-de-trabalhos, formatacao-de-trabalhos-academicos, indice, introducao, metodologia, normas-da-abnt, projeto-de-pesquisa, referencias, referencias-bibliograficas, regras-da-abnt, sumario, trabalho-de-conclusao-de-curso, trabalhos-academicos |
| 178773 | post | 2018-09-06 | O “tratamento de dados pessoais” no RGPD | o-tratamento-de-dados-pessoais-no-rgpd | <https://profmatheus.com/2018/09/06/o-tratamento-de-dados-pessoais-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178304 | post | 2018-09-09 | O ordenamento jurídico europeu e a proteção de dados | o-ordenamento-juridico-europeu-e-a-protecao-de-dados | <https://profmatheus.com/2018/09/09/o-ordenamento-juridico-europeu-e-a-protecao-de-dados/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178775 | post | 2018-09-10 | Princípios do tratamento de dados pessoais no RGPD | principios-do-tratamento-de-dados-pessoais-no-rgpd | <https://profmatheus.com/2018/09/10/principios-do-tratamento-de-dados-pessoais-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178778 | post | 2018-09-13 | O conceito de consentimento no RGPD | o-conceito-de-consentimento-no-rgpd | <https://profmatheus.com/2018/09/13/o-conceito-de-consentimento-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178294 | post | 2018-09-18 | O protocolo de consenso proof-of-work | o-protocolo-de-consenso-proof-of-work | <https://profmatheus.com/2018/09/18/o-protocolo-de-consenso-proof-of-work/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178782 | post | 2018-09-20 | O conceito de obrigação jurídica no RGPD | o-conceito-de-obrigacao-juridica-no-rgpd | <https://profmatheus.com/2018/09/20/o-conceito-de-obrigacao-juridica-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178296 | post | 2018-09-25 | Demonstração prática de uma blockchain | demonstracao-pratica-de-uma-blockchain | <https://profmatheus.com/2018/09/25/demonstracao-pratica-de-uma-blockchain/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178866 | post | 2018-09-27 | Sorteio dos 40 mil inscritos no Canal | sorteio-dos-40-mil-inscritos-no-canal | <https://profmatheus.com/2018/09/27/sorteio-dos-40-mil-inscritos-no-canal/> | technolawpt | 40-mil, assessoria-academica, assessoria-profissional, bitcoin, btc, canal-do-prof-matheus, canal-no-youtube, consultoria-academica, consultoria-profissional, instagram, livros, portugal, rmca-consultoria, sorteio, viver-em-portugal, youtube |
| 178835 | post | 2018-10-02 | O que é uma criptomoeda em detalhes | o-que-e-uma-criptomoeda-em-detalhes | <https://profmatheus.com/2018/10/02/o-que-e-uma-criptomoeda-em-detalhes/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178275 | post | 2018-10-03 | Saiba como formatar seus trabalhos acadêmicos | saiba-como-formatar-seus-trabalhos-academicos | <https://profmatheus.com/2018/10/03/saiba-como-formatar-seus-trabalhos-academicos/> | metodologia | abnt, abreviacao, abreviaturas, conclusao, desenvolvimento, formatacao, formatacao-de-trabalhos, formatacao-de-trabalhos-academicos, indice, introducao, metodologia, normas-da-abnt, projeto-de-pesquisa, referencias, referencias-bibliograficas, regras-da-abnt, sumario, trabalho-de-conclusao-de-curso, trabalhos-academicos |
| 178785 | post | 2018-10-04 | O interesse legítimo do responsável no RGPD | o-interesse-legitimo-do-responsavel-no-rgpd | <https://profmatheus.com/2018/10/04/o-interesse-legitimo-do-responsavel-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178837 | post | 2018-10-09 | As principais ideias de Satoshi Nakamoto | as-principais-ideias-de-satoshi-nakamoto | <https://profmatheus.com/2018/10/09/as-principais-ideias-de-satoshi-nakamoto/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178906 | post | 2018-10-11 | O interesse vital do titular dos dados | o-interesse-vital-do-titular-dos-dados | <https://profmatheus.com/2018/10/11/o-interesse-vital-do-titular-dos-dados/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178839 | post | 2018-10-16 | Como adquirir bitcoin pela mineração | como-adquirir-bitcoin-pela-mineracao | <https://profmatheus.com/2018/10/16/como-adquirir-bitcoin-pela-mineracao/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178841 | post | 2018-10-23 | Como adquirir BTC nas exchanges (primeira parte) | como-adquirir-btc-nas-exchanges-primeira-parte | <https://profmatheus.com/2018/10/23/como-adquirir-btc-nas-exchanges-primeira-parte/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178904 | post | 2018-10-25 | O fundamento do interesse público no RGPD | o-fundamento-do-interesse-publico-no-rgpd | <https://profmatheus.com/2018/10/25/o-fundamento-do-interesse-publico-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178843 | post | 2018-10-30 | Como adquirir BTC nas exchanges (segunda parte) | como-adquirir-btc-nas-exchanges-segunda-parte | <https://profmatheus.com/2018/10/30/como-adquirir-btc-nas-exchanges-segunda-parte/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xpr |
| 178902 | post | 2018-11-01 | A transparência e a limitação de finalidades | a-transparencia-e-a-limitacao-de-finalidades | <https://profmatheus.com/2018/11/01/a-transparencia-e-a-limitacao-de-finalidades/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178845 | post | 2018-11-06 | Como adquirir BTC nas exchanges (aula bônus) | como-adquirir-btc-nas-exchanges-aula-bonus | <https://profmatheus.com/2018/11/06/como-adquirir-btc-nas-exchanges-aula-bonus/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xrp |
| 178900 | post | 2018-11-08 | Os princípios da minimização dos dados e da exatidão | os-principios-da-minimizacao-dos-dados-e-da-exatidao | <https://profmatheus.com/2018/11/08/os-principios-da-minimizacao-dos-dados-e-da-exatidao/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178847 | post | 2018-11-13 | Como armazenar seus BTCs | como-armazenar-seus-btcs | <https://profmatheus.com/2018/11/13/como-armazenar-seus-btcs/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xrp |
| 178898 | post | 2018-11-14 | O princípio da limitação da conservação dos dados | o-principio-da-limitacao-da-conservacao-dos-dados | <https://profmatheus.com/2018/11/14/o-principio-da-limitacao-da-conservacao-dos-dados/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178896 | post | 2018-11-22 | A integridade e a confidencialidade dos dados | a-integridade-e-a-confidencialidade-dos-dados | <https://profmatheus.com/2018/11/22/a-integridade-e-a-confidencialidade-dos-dados/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178849 | post | 2018-11-27 | Como não perder seus BTCs | como-nao-perder-seus-btcs | <https://profmatheus.com/2018/11/27/como-nao-perder-seus-btcs/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, technolawpt, tecnologia, xrp |
| 178894 | post | 2018-11-29 | A responsabilidade como uma novidade do RGPD | a-responsabilidade-como-uma-novidade-do-rgpd | <https://profmatheus.com/2018/11/29/a-responsabilidade-como-uma-novidade-do-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178914 | post | 2018-12-04 | O que são altcoins e quais as principais | o-que-sao-altcoins-e-quais-as-principais | <https://profmatheus.com/2018/12/04/o-que-sao-altcoins-e-quais-as-principais/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, profmatheuspassos, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, tecnologia, xrp |
| 178892 | post | 2018-12-06 | Os direitos dos titulares de dados pessoais | os-direitos-dos-titulares-de-dados-pessoais | <https://profmatheus.com/2018/12/06/os-direitos-dos-titulares-de-dados-pessoais/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178912 | post | 2018-12-11 | O que são as famosas ICOs | o-que-sao-as-famosas-icos | <https://profmatheus.com/2018/12/11/o-que-sao-as-famosas-icos/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, profmatheuspassos, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, tecnologia, xrp |
| 178890 | post | 2018-12-13 | Os principais atores no RGPD | os-principais-atores-no-rgpd | <https://profmatheus.com/2018/12/13/os-principais-atores-no-rgpd/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178910 | post | 2018-12-18 | As diferenças entre security tokens e utility tokens | as-diferencas-entre-security-tokens-e-utility-tokens | <https://profmatheus.com/2018/12/18/as-diferencas-entre-security-tokens-e-utility-tokens/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, profmatheuspassos, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, tecnologia, xrp |
| 178888 | post | 2018-12-20 | As funções das autoridades de controle | as-funcoes-das-autoridades-de-controle | <https://profmatheus.com/2018/12/20/as-funcoes-das-autoridades-de-controle/> | protecao-de-dados, technolawpt | autoridade-de-controle, consentimento, dados-anonimizados, dados-pessoais, dados-pseudonimizados, direito, direito-e-tecnologia, direitos, direitos-fundamentais, diretiva-da-uniao-europeia, gdpr, general-data-protection-regulation, interesse-legitimo, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd, tecnologia, uniao-europeia |
| 178908 | post | 2018-12-21 | O que são os smart contracts | o-que-sao-os-smart-contracts | <https://profmatheus.com/2018/12/21/o-que-sao-os-smart-contracts/> | blockchain, technolawpt | altcoin, altcoins, bitcoin, blockchain, btc, chave-privada, chave-publica, criptografia, criptomoedas, cryptocurrencies, direito, etc, eth, ethereum, ethereum-classic, hash, hash-256, ledger, litecoin, ltc, mineracao, moeda-digital, moedas-digitais, profmatheuspassos, proof-of-stake, proof-of-work, regulacao, ripple, seguranca, tecnologia, xrp |
| 180177 | post | 2019-04-03 | Cursos gratuitos sobre as normas da ABNT | cursos-gratuitos-sobre-as-normas-da-abnt | <https://profmatheus.com/2019/04/03/cursos-gratuitos-sobre-as-normas-da-abnt/> | educacao | abnt, cursos |
| 180220 | post | 2019-04-18 | Blockchain e proteção de dados | blockchain-e-protecao-de-dados | <https://profmatheus.com/2019/04/18/blockchain-e-protecao-de-dados/> | protecao-de-dados | dpo, edp, gdpr, general-data-protection-regulation, lgpd, protecao-de-dados, protecao-de-dados-na-uniao-europeia, protecao-de-dados-pessoais, regulamento-geral-de-protecao-de-dados, rgpd |
| 180275 | post | 2019-05-22 | Como atuar como um DPO | como-atuar-como-um-dpo | <https://profmatheus.com/2019/05/22/como-atuar-como-um-dpo/> | direito, protecao-de-dados, tecnologia | data-protection-officer, dpo, edp, gdpr, general-data-protection-regulation, lei-geral-de-protecao-de-dados, lgpd, regulamento-geral-de-protecao-de-dados, rgpd |
| 180365 | post | 2019-07-12 | Breves encontros: uma carta aberta para advogados | breves-encontros-uma-carta-aberta-para-advogados | <https://profmatheus.com/2019/07/12/breves-encontros-uma-carta-aberta-para-advogados/> | protecao-de-dados | data-protection, data-protection-officer, general-data-protection-regulation, protecao-de-dados, regulamento-geral-de-protecao-de-dados |
| 180384 | post | 2019-07-16 | A proteção de dados pessoais envelhecida pela inteligência artificial | a-protecao-de-dados-pessoais-envelhecida-pela-inteligencia-artificial | <https://profmatheus.com/2019/07/16/a-protecao-de-dados-pessoais-envelhecida-pela-inteligencia-artificial/> | protecao-de-dados | data-protection, data-protection-officer, dpo, gdpr, lgpd, protecao-de-dados, rgpd |
| 180403 | post | 2019-07-26 | Faça o que eu digo, não faça o que eu faço | faca-o-que-eu-digo-nao-faca-o-que-eu-faco | <https://profmatheus.com/2019/07/26/faca-o-que-eu-digo-nao-faca-o-que-eu-faco/> | protecao-de-dados | data-protection, data-protection-officer, dpo, gdpr, lgpd, protecao-de-dados, rgpd |
| 180424 | post | 2019-08-03 | Atenção com o plugin do Facebook | atencao-com-o-plugin-do-facebook | <https://profmatheus.com/2019/08/03/atencao-com-o-plugin-do-facebook/> | protecao-de-dados | cjeu, data-protection, data-protection-officer, dpo, gdpr, lgpd, protecao-de-dados, rgpd, tjue |
| 180443 | post | 2019-08-12 | Denique legem habemus in Portugal | denique-legem-habemus-in-portugal | <https://profmatheus.com/2019/08/12/denique-legem-habemus-in-portugal/> | protecao-de-dados | data-protection, data-protection-officer, dpo, gdpr, lgpd, portugal, protecao-de-dados, rgpd |
| 180458 | post | 2019-08-21 | Em casa de ferreiro o espeto é de pau | em-casa-de-ferreiro-o-espeto-e-de-pau | <https://profmatheus.com/2019/08/21/em-casa-de-ferreiro-o-espeto-e-de-pau/> | protecao-de-dados | data-protection, data-protection-officer, dpa, dpo, gdpr, grecia, greece, lgpd, protecao-de-dados, rgpd |
| 180473 | post | 2019-08-27 | A escola e a proteção de dados pessoais | a-escola-e-a-protecao-de-dados-pessoais | <https://profmatheus.com/2019/08/27/a-escola-e-a-protecao-de-dados-pessoais/> | protecao-de-dados | aidp, consent, consentimento, data-protection, data-protection-officer, dpa, dpia, dpo, gdpr, lgpd, protecao-de-dados, rgpd, suecia, sweden |
| 180508 | post | 2019-09-09 | O DPO deve ser independente, mas como? | o-dpo-deve-ser-independente-mas-como | <https://profmatheus.com/2019/09/09/o-dpo-deve-ser-independente-mas-como/> | protecao-de-dados | aipd, compliance, conformidade, data-protection, data-protection-officer, dpia, dpo, gdpr, iapp, lgpd, protecao-de-dados, rgpd |
| 180665 | post | 2019-10-18 | Cookies que deram indigestão | cookies-que-deram-indigestao | <https://profmatheus.com/2019/10/18/cookies-que-deram-indigestao/> | protecao-de-dados | cookies, data-protection-officer, dataprivacy, dataprotection, dpo, fines, gdpr, multas, privacidade, privacy, protecao-de-dados, rgpd |
| 180673 | post | 2019-10-22 | Contratos entre controlador e processador | contratos-entre-controlador-e-processador | <https://profmatheus.com/2019/10/22/contratos-entre-controlador-e-processador/> | protecao-de-dados | contratos, controlador, controllers, data-protection, data-protection-officer, dpo, gdpr, lgpd, privacidade, privacy, processador, processors, protecao-de-dados, rgpd |
| 180685 | post | 2019-10-24 | Proteção de dados e blockchain | protecao-de-dados-e-blockchain | <https://profmatheus.com/2019/10/24/protecao-de-dados-e-blockchain/> | blockchain, direito, protecao-de-dados, tecnologia | aipd, bitcoin, controlador, controllers, data-privacy, data-protection, data-protection-officer, direito-digital, dpia, dpo, gdpr, lgpd, privacidade, privacy, processador, processors, rgpd |
| 180689 | post | 2019-10-28 | Como hackear 1 milhão de senhas em 40 min | como-hackear-1-milhao-de-senhas-em-40-min | <https://profmatheus.com/2019/10/28/como-hackear-1-milhao-de-senhas-em-40-min/> | tecnologia | ciberseguranca, cracker, hacker, programacao, python, seguranca, senhas, tecnologia |
| 180698 | post | 2019-10-30 | Mais uma multa por violação de dados | mais-uma-multa-por-violacao-de-dados | <https://profmatheus.com/2019/10/30/mais-uma-multa-por-violacao-de-dados/> | protecao-de-dados | austria, data-privacy, data-protection, data-protection-officer, dpo, gdpr, lgpd, multas, privacidade, protecao-de-dados, regulamento-geral-de-protecao-de-dados, rgpd |
| 180720 | post | 2019-11-01 | Cinco novas multas na Europa | cinco-novas-multas-na-europa | <https://profmatheus.com/2019/11/01/cinco-novas-multas-na-europa/> | protecao-de-dados | data-privacy, data-protection, data-protection-officer, dpo, gdpr, lgpd, multas, polonia, privacidade, protecao-de-dados, regulamento-geral-de-protecao-de-dados, rgpd, romenia |
| 180820 | post | 2019-11-20 | A retirada do consentimento não deve ser impedida | consentimento | <https://profmatheus.com/2019/11/20/consentimento/> | protecao-de-dados | coimas, consentimento, dados-pessoais, data-privacy, data-protection, data-protection-officer, dpo, gdpr, infracao, lgpd, multas, polonia, privacidade, protecao-de-dados, regulamento-geral-de-protecao-de-dados, rgpd |
| 180868 | post | 2019-11-29 | Uso de dados pessoais em eleições na Europa | uso-de-dados-pessoais-em-eleicoes-na-europa | <https://profmatheus.com/2019/11/29/uso-de-dados-pessoais-em-eleicoes-na-europa/> | direito-eleitoral-2, eleicoes, protecao-de-dados | data-privacy, data-protection, edps, eleicoes, european-union, parlamento-europeu, privacidade, privacy, protecao-de-dados, uniao-europeia |
| 181182 | post | 2020-03-18 | Quarentena de estudos | quarentena-de-estudos | <https://profmatheus.com/2020/03/18/quarentena-de-estudos/> | blockchain, educacao, metodologia, protecao-de-dados | abnt, bitcoin, blockchain, criptomoedas, data-protection-officer, dpo, gdpr, lgpd, metodologia, metodologia-cientifica, protecao-de-dados, rgpd |

## Filas de revisão

A triagem usa o corpo exportado de cada publicação. Os sinais podem se sobrepor. As listas abaixo contêm somente ID e URL original. Conferir também recursos renderizados pelo tema, campos auxiliares e binários em ambiente privado. Um padrão textual não prova a natureza pessoal do dado.

### Host pensarpoliticamente.files.wordpress.com · 41

| ID | URL |
| --- | --- |
| 3319 | <https://profmatheus.com/sobre-o-autor/livros/> |
| 1928 | <https://profmatheus.com/2010/03/17/as-informacoes-da-midia/> |
| 2034 | <https://profmatheus.com/2010/07/23/internet-e-politica/> |
| 2085 | <https://profmatheus.com/2010/08/21/dilma-sobe-serra-desce-2/> |
| 2518 | <https://profmatheus.com/2011/05/09/66-anos-do-fim-da-segunda-guerra-mundial/> |
| 2644 | <https://profmatheus.com/2011/11/06/a-responsabilidade-de-cada-um/> |
| 2648 | <https://profmatheus.com/2011/11/06/o-mundo-precisa-mudar/> |
| 2710 | <https://profmatheus.com/2011/11/18/e-realmente-um-joao-bobo/> |
| 2732 | <https://profmatheus.com/2011/11/21/textos-sobre-montesquieu-e-tocqueville/> |
| 2749 | <https://profmatheus.com/2011/11/25/material-sobre-kant-montesquieu-tocqueville-e-weber/> |
| 2782 | <https://profmatheus.com/2011/12/05/reflexao-da-semana/> |
| 2837 | <https://profmatheus.com/2011/12/25/feliz-natal/> |
| 2860 | <https://profmatheus.com/2012/01/11/a-cara-da-liberdade/> |
| 2879 | <https://profmatheus.com/2012/02/04/absurdos-do-brasil-2/> |
| 2890 | <https://profmatheus.com/2012/02/09/para-reflexao/> |
| 2904 | <https://profmatheus.com/2012/02/14/guerra-e-paz/> |
| 3154 | <https://profmatheus.com/2012/08/20/esclarecimentos-sobre-o-voto-nulo/> |
| 3212 | <https://profmatheus.com/2013/10/30/direito-e-politica-relacoes-obvias-mas-que-poucos-querem-ver/> |
| 3217 | <https://profmatheus.com/2013/10/31/amigos-para-sempre/> |
| 3227 | <https://profmatheus.com/2013/11/08/da-liberdade-de-escolha/> |
| 3243 | <https://profmatheus.com/2013/11/16/a-diferenca/> |
| 3252 | <https://profmatheus.com/2013/11/19/essa-e-boa/> |
| 3259 | <https://profmatheus.com/2013/11/30/quando-palavras-sao-desnecessarias/> |
| 3289 | <https://profmatheus.com/2014/01/20/cuidado-na-hora-de-votar/> |
| 3297 | <https://profmatheus.com/2014/01/23/novidades-a-vista/> |
| 3310 | <https://profmatheus.com/2014/01/26/nao-estude-em-cima-da-hora/> |
| 3312 | <https://profmatheus.com/2014/02/11/livro-reforma-do-estado-e-democracia-em-formato-epub/> |
| 3332 | <https://profmatheus.com/2014/02/21/ucrania-ontem-e-hoje/> |
| 3373 | <https://profmatheus.com/2014/02/25/livro-aprendendo-a-votar/> |
| 3383 | <https://profmatheus.com/2014/03/20/livros-na-ibooks-store/> |
| 146001 | <https://profmatheus.com/2014/07/27/prof-saul-tourinho-leal-lanca-novo-livro-sobre-direitos-fundamentais/> |
| 155565 | <https://profmatheus.com/2014/09/04/a-inflacao-legislativa-a-partir-da-constituicao-federal-de-1988/> |
| 155568 | <https://profmatheus.com/2014/09/11/o-financiamento-de-campanha-eleitoral-e-sua-influencia-na-representacao-politica/> |
| 163621 | <https://profmatheus.com/2015/01/28/visita-a-auschwitz/> |
| 163733 | <https://profmatheus.com/2015/02/06/e-possivel-realizar-mudancas-no-brasil/> |
| 163774 | <https://profmatheus.com/2015/02/19/novos-livros-digitais-publicados/> |
| 163869 | <https://profmatheus.com/2015/02/23/impeachment-ou-nao/> |
| 163990 | <https://profmatheus.com/2015/03/06/todo-o-poder-emana-do-povo/> |
| 164005 | <https://profmatheus.com/2015/03/09/novidades-da-semana/> |
| 177095 | <https://profmatheus.com/2015/10/20/a-eleicao-em-lista-fechada/> |
| 177124 | <https://profmatheus.com/2016/02/11/estamos-no-instagram-e-no-snapchat/> |

### Shortcode contact-form · 2

| ID | URL |
| --- | --- |
| 2666 | <https://profmatheus.com/sobre-o-site/> |
| 177273 | <https://profmatheus.com/contato/> |

### Shortcode metaslider · 1

| ID | URL |
| --- | --- |
| 177212 | <https://profmatheus.com/> |

### Formulário HTML · 1

| ID | URL |
| --- | --- |
| 177269 | <https://profmatheus.com/inscreva-se-em-nossa-lista/> |

### Bloco de formulário Jetpack ou WPForms · 2

| ID | URL |
| --- | --- |
| 181204 | <https://profmatheus.com/webinares-gratuitos/> |
| 182814 | <https://profmatheus.com/inscricao-para-m1-edicao-2021-opcao-gratuita/> |

### Iframe · 1

| ID | URL |
| --- | --- |
| 177581 | <https://profmatheus.com/2017/07/13/votacoes-democraticas-pelo-celular/> |

### Shortcode embed · 20

| ID | URL |
| --- | --- |
| 177830 | <https://profmatheus.com/curso-de-metodologia-cientifica/> |
| 177069 | <https://profmatheus.com/2015/07/04/debate-sobre-a-reducao-da-maioridade-penal-no-brasil/> |
| 177113 | <https://profmatheus.com/2016/01/26/o-que-significa-totalitarismo/> |
| 177119 | <https://profmatheus.com/2016/02/03/uma-imagem-vale-mais-que-mil-palavras/> |
| 177129 | <https://profmatheus.com/2016/02/18/evolucao-historica-do-estado-moderno/> |
| 177196 | <https://profmatheus.com/2016/06/20/informacoes-gerais-curso-de-metodologia-cientifica/> |
| 177313 | <https://profmatheus.com/2017/05/02/curso-gratuito-de-metodologia-cientifica/> |
| 177343 | <https://profmatheus.com/2017/05/03/aula-7-curso-de-ciencia-politica/> |
| 177399 | <https://profmatheus.com/2017/05/07/novo-logotipo/> |
| 177407 | <https://profmatheus.com/2017/05/10/imigracao-e-terrorismo-na-europa/> |
| 177452 | <https://profmatheus.com/2017/05/24/a-lei-de-nacionalidade-portuguesa/> |
| 177492 | <https://profmatheus.com/2017/05/31/a-arte-imita-a-vida/> |
| 177496 | <https://profmatheus.com/2017/06/01/a-vida-imita-a-arte/> |
| 177639 | <https://profmatheus.com/2017/08/03/um-novo-semestre-letivo-comeca/> |
| 178241 | <https://profmatheus.com/2018/07/30/o-direito-a-felicidade-e-a-dignidade-humana/> |
| 178280 | <https://profmatheus.com/2018/07/31/curso-basico-de-blockchain-e-criptomoedas/> |
| 178271 | <https://profmatheus.com/2018/08/01/curso-gratuito-sobre-normas-da-abnt/> |
| 178306 | <https://profmatheus.com/2018/08/02/vamos-falar-sobre-a-protecao-de-dados-pessoais/> |
| 178273 | <https://profmatheus.com/2018/09/05/saiba-como-formatar-seu-projeto-de-pesquisa/> |
| 178275 | <https://profmatheus.com/2018/10/03/saiba-como-formatar-seus-trabalhos-academicos/> |

### Título vazio · 1

| ID | URL |
| --- | --- |
| 3182 | <https://profmatheus.com/2013/02/27/3182-2/> |

### Corpo vazio · 5

| ID | URL |
| --- | --- |
| 177216 | <https://profmatheus.com/blog/> |
| 178788 | <https://profmatheus.com/perfil/> |
| 181436 | <https://profmatheus.com/painel/> |
| 140208 | <https://profmatheus.com/2014/07/03/distritais-aproveitam-distracao-da-copa-para-mudar-regras-de-ocupacao-urbana-no-df/> |
| 146122 | <https://profmatheus.com/2014/07/28/eleicoes-2014-nas-urnas-o-tipo-de-ocupacao-urbana-que-eleitor-deseja-para-brasilia/> |

### Padrão de e-mail · 17

| ID | URL |
| --- | --- |
| 2666 | <https://profmatheus.com/sobre-o-site/> |
| 177269 | <https://profmatheus.com/inscreva-se-em-nossa-lista/> |
| 177273 | <https://profmatheus.com/contato/> |
| 181204 | <https://profmatheus.com/webinares-gratuitos/> |
| 182044 | <https://profmatheus.com/maratona-de-protecao-de-dados-etapa-m1/> |
| 182067 | <https://profmatheus.com/maratona-de-protecao-de-dados-etapa-m3/> |
| 182795 | <https://profmatheus.com/aviso-de-privacidade-lista-de-emails/> |
| 182814 | <https://profmatheus.com/inscricao-para-m1-edicao-2021-opcao-gratuita/> |
| 183319 | <https://profmatheus.com/privacy-bounty/> |
| 2145 | <https://profmatheus.com/2010/09/10/essa-mania-de-lei/> |
| 2254 | <https://profmatheus.com/2010/10/16/e-dificil-fabricar-caudilhos/> |
| 2264 | <https://profmatheus.com/2010/10/22/um-festival-de-regressao/> |
| 2305 | <https://profmatheus.com/2010/11/08/dilma-a-tortura-julgada-a-anistia-sangrada/> |
| 2312 | <https://profmatheus.com/2010/11/10/cota-de-ministras-e-politicas-de-genero/> |
| 2422 | <https://profmatheus.com/2011/03/26/a-um-passo-do-linchamento/> |
| 2432 | <https://profmatheus.com/2011/04/04/a-cabeca-na-bandeja/> |
| 163677 | <https://profmatheus.com/2014/01/22/obrigado-por-comprar/> |

### Padrão de IPv4 · 1

| ID | URL |
| --- | --- |
| 177051 | <https://profmatheus.com/2015/06/02/superior-tribunal-de-justica/> |

### Correspondência com o endereço cadastral do autor · 1

| ID | URL |
| --- | --- |
| 2666 | <https://profmatheus.com/sobre-o-site/> |


## Mídias

**583 registros de anexo** — 8 privados excluídos e 575 com estado herdado. Estes últimos apontam para 574 URLs distintas, com um caminho repetido. Estado herdado não garante disponibilidade pública. Há 346 sem publicação-pai, 211 ligados a posts ou páginas publicados e 18 com outros vínculos. A relação com o pai não determina uso.

### Ano de registro e vínculo

A coluna total inclui os privados apenas na soma estatística. As demais colunas classificam os 575 registros herdados pela data local do anexo. Os anos sem registros no intervalo têm valor zero.

| Ano | Total | Herdados | Imagens | Outros | Com referência | Sem referência |
| --- | --- | --- | --- | --- | --- | --- |
| 2009 | 1 | 1 | 1 | 0 | 0 | 1 |
| 2010 | 6 | 6 | 6 | 0 | 3 | 3 |
| 2011 | 19 | 19 | 13 | 6 | 12 | 7 |
| 2012 | 15 | 15 | 11 | 4 | 9 | 6 |
| 2013 | 7 | 7 | 7 | 0 | 4 | 3 |
| 2014 | 60 | 60 | 54 | 6 | 33 | 27 |
| 2015 | 45 | 45 | 45 | 0 | 44 | 1 |
| 2016 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2017 | 125 | 117 | 94 | 23 | 92 | 25 |
| 2018 | 139 | 139 | 108 | 31 | 75 | 64 |
| 2019 | 91 | 91 | 26 | 65 | 23 | 68 |
| 2020 | 63 | 63 | 15 | 48 | 5 | 58 |
| 2021 | 11 | 11 | 9 | 2 | 5 | 6 |
| 2022 | 1 | 1 | 0 | 1 | 0 | 1 |
| Total | 583 | 575 | 389 | 186 | 305 | 270 |

### Extensão e MIME indicativo

O elemento de MIME do post está ausente. As variantes nos metadados não comprovam o formato do original. A classificação abaixo usa a extensão da URL, sujeita à verificação de assinatura e tipo real dos arquivos na recuperação.

#### 389 imagens

| Extensão | MIME provável | Herdados | Com referência | Sem referência |
| --- | --- | --- | --- | --- |
| JPG | image/jpeg | 257 | 196 | 61 |
| JPEG | image/jpeg | 10 | 9 | 1 |
| PNG | image/png | 119 | 73 | 46 |
| GIF | image/gif | 3 | 2 | 1 |

#### 186 documentos, compactados, calendários e vídeos

| Extensão | MIME provável | Herdados | Com referência | Sem referência |
| --- | --- | --- | --- | --- |
| PDF | application/pdf | 145 | 23 | 122 |
| ZIP | application/zip | 18 | 0 | 18 |
| ICS | text/calendar | 8 | 0 | 8 |
| DOCX | application/vnd.openxmlformats-officedocument.wordprocessingml.document | 5 | 1 | 4 |
| WMV | video/x-ms-wmv | 3 | 0 | 3 |
| PPTX | application/vnd.openxmlformats-officedocument.presentationml.presentation | 3 | 1 | 2 |
| TXT | text/plain | 2 | 0 | 2 |
| DOC | application/msword | 1 | 0 | 1 |
| MP4 | video/mp4 | 1 | 0 | 1 |

Considerando os 583 registros apenas em agregado, TXT soma 10 e as demais contagens por extensão permanecem iguais. A exportação só traz registros e referências. Não se conhece o tamanho real do conjunto. Versões sucessivas de binários aumentam o histórico e o custo de clonagem do Git público. Medir tamanhos e duplicidade, verificar direitos autorais, licenças de redistribuição, dados pessoais, metadados, conteúdo de arquivos compactados e segurança antes de versionar qualquer binário.

### Como classificar o uso

1. Buscar caminhos de uploads no corpo, normalizar entidades e codificação de URL e cruzar com originais, variantes declaradas e sufixos de dimensão. Das 116 ocorrências, 113 locais correspondem a 86 IDs. Três ocorrências externas ficaram sem correspondência.
2. Cruzar classes de imagem, marcações de anexo e IDs de blocos de imagem com o cadastro. Dos 176 IDs distintos, 138 correspondem a anexos herdados, 2 coincidem com privados e 36 não correspondem a anexos. Bloquear os privados. IDs antigos podem colidir entre instalações, portanto validar arquivo e contexto antes da recuperação.
3. Unir os 165 IDs encontrados no corpo com os destaques. Em 190 publicações há 225 entradas de destaque, com 183 IDs distintos. Destes, 145 correspondem a anexos herdados e 38 não constam como anexos, afetando 44 referências. Cinco estão tanto no corpo quanto nos destaques entre os correspondentes.
4. A união resulta em **305 com referência** (280 imagens e 25 outros) e **270 sem referência detectada** (109 imagens e 161 outros). Estes ainda podem aparecer em menus, tema, plugins ou links externos. A classificação é uma triagem por registro e não autoriza descarte ou publicação.

O ícone indicado em `image/url` é <https://profmatheus.com/wp-content/uploads/2021/05/cropped-logoDataUX-scaled-1-32x32.jpg>. A variante corresponde a um registro fora dos 305 e precisa ser recuperada separadamente.

Nos corpos há 244 ocorrências de `pensarpoliticamente.files.wordpress.com` em 41 publicações, 163 HTTPS e 81 HTTP. Há 1.253 ocorrências de `http://` em 692 publicações, incluindo as do host legado. Contam-se ocorrências textuais, não endereços únicos. Conferir o destino de cada link antes de alterar protocolo ou substituir uma mídia.

## Recursos legados

| Evidência | Tratamento proposto |
| --- | --- |
| MetaSlider, 1 slider, 8 slides e 1 shortcode | Recuperar a ordem e as imagens públicas autorizadas, com legenda estática. |
| 2 pop-ups, 8 temas de pop-up, CSS personalizado e estilos globais | Conferir dependências editoriais. Descartar execução e estilos do tema antigo. |
| WPCode, 4 termos de tags, 2 de localização e 2 de tipo, incluindo PHP | Há classificação de snippets, sem itens do tipo WPCode no WXR. Não extrair nem executar código. |
| Jetpack, cache de relacionados em 810 publicações | Descartar cache e conferir links editoriais separadamente. |
| 1.039 metadados com prefixo de oEmbed, 885 marcados como desconhecidos | Recuperar links de origem. Metadados incluem entradas auxiliares, sem equivalência direta com embeds. |
| 130 aberturas de caption, 22 de embed, 35 de YouTube, 4 de wpvideo, 5 de Polldaddy | Preservar legendas, contexto e links acessíveis. Desativar votações. |
| 2 aberturas de contact-form, 9 campos, 1 formulário HTML, 1 bloco Jetpack e 1 seletor WPForms | Remover coleta de dados e processamento. Revisar a informação pública adjacente. |
| 1 iframe, blocos do editor em 41 publicações e marcadores entre colchetes | Conferir incorporações e distinguir shortcodes de notas ou citações antes da conversão. |
| Prefixos de metadados Yoast, QUADS e WPAS, vestígios de Twenty Seventeen | Revisar descrições e miniaturas. Metadados não provam ativação atual dos plugins. |

Há 20 atribuições de formato de post (9 vídeo, 7 padrão, 3 imagem e 1 link). Além dos menus e dos 8 termos do WPCode, há 2 termos de MetaSlider. Não importar tipos auxiliares como textos.

## Navegação

| Menu | Conteúdo | Personalizado | Taxonomia | Total |
| --- | --- | --- | --- | --- |
| barra-principal | 12 | 8 | 2 | 22 |
| livros | 1 | 0 | 0 | 1 |
| politicas-termos | 2 | 0 | 0 | 2 |
| rodape | 0 | 1 | 0 | 1 |
| sobre-este-site | 1 | 0 | 0 | 1 |
| sobre-o-autor | 1 | 0 | 0 | 1 |
| Total | 17 | 9 | 2 | 28 |

## Taxonomias

O cadastro contém 47 categorias e 1.555 tags. As publicações usam 46 categorias e 1.537 tags, com 2.997 e 7.354 atribuições respectivamente. O valor zero indica ausência de uso no conjunto editorial exportado. Não presumir que o arquivo do termo exista no servidor.

Os pares `dpo` e `dpo-2`, `sweden` e `sweden-2` repetem nomes após normalização de caixa e espaços. Os dois slugs com sufixo têm uso zero. Revisar a barra invertida ao fim do rótulo de `inteligentes` e as grafias de `clentelismo`, `formacao-pedadogica`, `metodologia-cienitfica`, `compenhague`, `camara-dos-depu` e `cass-r-sunstain`. Registrar aliases antes de qualquer fusão.

### Categorias

| Slug original | Rótulo | Publicações |
| --- | --- | --- |
| autoritarismo | autoritarismo | 38 |
| blockchain | blockchain | 24 |
| cidadania | cidadania | 208 |
| ciencia-politica | ciência política | 47 |
| corrupcao | corrupção | 94 |
| cultura | cultura | 165 |
| democracia | democracia | 339 |
| direito | Direito | 103 |
| direito-constitucional-2 | direito constitucional | 74 |
| direito-eleitoral-2 | direito eleitoral | 41 |
| direitos-fundamentais | direitos fundamentais | 15 |
| direitos-humanos | direitos humanos | 42 |
| direitos-politicos | direitos políticos | 5 |
| economia | economia | 69 |
| educacao | educação | 102 |
| eleicoes | eleições | 34 |
| eleicoes-2010 | eleições 2010 | 29 |
| eleicoes-2012 | eleições 2012 | 20 |
| eleicoes-2014 | eleições 2014 | 29 |
| federalismo | federalismo | 12 |
| historia | história | 96 |
| imoralidade | imoralidade | 97 |
| infraestrutura | infraestrutura | 4 |
| liberalismo | liberalismo | 12 |
| meio-ambiente | meio ambiente | 5 |
| metodologia | metodologia | 11 |
| midia | mídia | 44 |
| oposicao | oposição | 25 |
| participacao-politica | participação política | 187 |
| partidos-politicos | partidos políticos | 63 |
| patrimonialismo | patrimonialismo | 9 |
| politica | política | 528 |
| politica-externa | política externa | 26 |
| protecao-de-dados | proteção de dados | 39 |
| reforma-politica | reforma política | 27 |
| relacoes-internacionais | relações internacionais | 28 |
| religiao | religião | 4 |
| representacao-politica | representação política | 93 |
| republica | república | 4 |
| sem-categoria | Sem categoria | 0 |
| sistema-eleitoral | sistema eleitoral | 10 |
| sobre | Sobre | 3 |
| technolawpt | technolawpt | 47 |
| tecnologia | tecnologia | 5 |
| teoria-juridica | teoria jurídica | 68 |
| teoria-politica | teoria política | 70 |
| uncategorized | Uncategorized | 2 |

### Tags

| Slug original | Rótulo | Publicações |
| --- | --- | --- |
| 11-de-setembro | 11 de setembro | 1 |
| 12-5272011 | 12.527/2011 | 1 |
| 1871 | 1871 | 1 |
| 1964 | 1964 | 1 |
| 2011 | 2011 | 3 |
| 40-mil | 40 mil | 1 |
| 911 | 911 | 1 |
| abnt | ABNT | 11 |
| abnt-nbr-12225 | ABNT NBR 12225 | 1 |
| abnt-nbr-14724 | ABNT NBR 14724 | 2 |
| abnt-nbr-15287 | ABNT NBR 15287 | 2 |
| abnt-nbr-6027 | ABNT NBR 6027 | 0 |
| abnt-nbr-6032 | ABNT NBR 6032 | 1 |
| abnt-nbr-6034 | ABNT NBR 6034 | 1 |
| aborto | aborto | 1 |
| aborto-legal | aborto legal | 1 |
| abreviacao | abreviação | 3 |
| abreviaturas | abreviaturas | 3 |
| absolutismo | absolutismo | 5 |
| absurdo | absurdo | 3 |
| academia | academia | 1 |
| acao-social | ação social | 1 |
| accountability | accountability | 1 |
| aceitacao | aceitação | 1 |
| administracao-publica | administração pública | 1 |
| adolf-hitler | Adolf Hitler | 3 |
| advogado | advogado | 1 |
| aecio | Aécio | 17 |
| aecio-neves | Aécio Neves | 17 |
| aeronautica | Aeronáutica | 1 |
| aeroportos | aeroportos | 2 |
| afeganistao | Afeganistão | 3 |
| africa | África | 2 |
| africa-do-sul | África do Sul | 1 |
| agnelo | Agnelo | 1 |
| agnelo-queiroz | Agnelo Queiroz | 3 |
| agripino-maia | Agripino Maia | 1 |
| agu | AGU | 1 |
| agua | água | 1 |
| ahmadinejad | Ahmadinejad | 3 |
| aidp | AIDP | 1 |
| aipd | AIPD | 2 |
| albaneses | albaneses | 1 |
| albie-sachs | Albie Sachs | 1 |
| alckmin | Alckmin | 6 |
| aldo-arantes | Aldo Arantes | 1 |
| aldo-rebelo | Aldo Rebelo | 1 |
| alemanha | Alemanha | 22 |
| alerj | ALERJ | 1 |
| alexander-hamilton | Alexander Hamilton | 1 |
| aliados | Aliados | 1 |
| alistabilidade | alistabilidade | 1 |
| aloizio-mercadante | Aloízio Mercadante | 1 |
| altcoin | altcoin | 21 |
| altcoins | altcoins | 21 |
| althusser | Althusser | 1 |
| amazonia | Amazônia | 1 |
| ameacas | ameaças | 1 |
| america-latina | América Latina | 5 |
| americanos | americanos | 2 |
| amsterdam | Amsterdam | 1 |
| anais | anais | 1 |
| anarquismo | anarquismo | 1 |
| anencefalia | anencefalia | 1 |
| angela-merkel | Angela Merkel | 5 |
| anj | ANJ | 1 |
| ano | ano | 1 |
| antiguidade | Antiguidade | 1 |
| antoine-de-saint-exupery | Antoine de Saint-Exupéry | 1 |
| antonio-palocci | Antonio Palocci | 5 |
| ap-470 | AP 470 | 1 |
| apagao | apagão | 3 |
| aparelhos-ideologicos-do-estado | aparelhos ideológicos do Estado | 1 |
| apoia-se | APOIA.se | 1 |
| aprendendo-a-votar | Aprendendo a votar | 5 |
| aprendizado | aprendizado | 1 |
| apresentacao | apresentação | 1 |
| aproximacao | aproximação | 1 |
| aquecimento-global | aquecimento global | 1 |
| arabes | árabes | 1 |
| arabia-saudita | Arábia Saudita | 1 |
| arendt | Arendt | 1 |
| argelia | Argélia | 1 |
| argentina | Argentina | 5 |
| aristoteles | Aristóteles | 2 |
| armas-nucleares | armas nucleares | 3 |
| arquivo-nacional | arquivo nacional | 1 |
| arruda | Arruda | 9 |
| articulacao | articulação | 1 |
| articulacao-politica | articulação política | 1 |
| artigo | artigo | 2 |
| artigo-cientifico | artigo científico | 2 |
| asia | Ásia | 1 |
| assembleia-legislativa | Assembleia Legislativa | 3 |
| assembleia-popular | Assembleia Popular | 1 |
| assessoria-academica | assessoria acadêmica | 1 |
| assessoria-profissional | assessoria profissional | 1 |
| associacao-nacional-dos-jornais | Associação Nacional dos Jornais | 1 |
| aswan | Aswan | 2 |
| ativismo-judicial | ativismo judicial | 4 |
| ato-juridico | ato jurídico | 1 |
| atraso-digital | atraso digital | 2 |
| audiencia-publica | audiência pública | 1 |
| audio | áudio | 1 |
| aulas | aulas | 1 |
| aulas-gratuitas | aulas gratuitas | 1 |
| auschwitz | Auschwitz | 4 |
| australia | Austrália | 1 |
| austria | Áustria | 1 |
| automacao | automação | 1 |
| autonomia-da-mulher | autonomia da mulher | 1 |
| autoridade | autoridade | 3 |
| autoridade-de-controle | autoridade de controle | 21 |
| autoritario | autoritário | 2 |
| autoritarismo | autoritarismo | 8 |
| avaliacao | avaliação | 1 |
| avaliacoes | avaliações | 1 |
| ayres-britto | Ayres Britto | 2 |
| balinha-de-menta | balinha de menta | 1 |
| baltico | Báltico | 1 |
| banco-central | Banco Central | 4 |
| banco-central-europeu | Banco Central Europeu | 1 |
| banco-mundial | Banco Mundial | 3 |
| bancos | bancos | 3 |
| barack-obama | Barack Obama | 9 |
| bc | BC | 1 |
| belgica | Bélgica | 1 |
| belo-monte | Belo Monte | 1 |
| bem-comum | bem comum | 2 |
| bem-estar | bem-estar | 1 |
| bens-ambientais | bens ambientais | 1 |
| bentham | Bentham | 1 |
| berlim | Berlim | 10 |
| berlusconi | Berlusconi | 1 |
| biblia | Bíblia | 1 |
| bill-clinton | Bill Clinton | 1 |
| biocombustiveis | biocombustíveis | 1 |
| biosseguranca | biossegurança | 1 |
| bipartidarismo | bipartidarismo | 1 |
| birkenau | Birkenau | 2 |
| bitcoin | Bitcoin | 24 |
| blecaute | blecaute | 1 |
| blockchain | blockchain | 24 |
| bloco-europeu | bloco europeu | 1 |
| blog | blog | 2 |
| bndes | BNDES | 1 |
| bobbio | Bobbio | 5 |
| bolivia | Bolívia | 2 |
| bolsa-de-valores | bolsa de valores | 1 |
| bolsa-familia | Bolsa Família | 5 |
| bolsas | bolsas | 1 |
| bolsas-de-valores | bolsas de valores | 1 |
| bomba-nuclear | bomba nuclear | 1 |
| bonitos | bonitos | 1 |
| bosnia-herzegovina | Bósnia-Herzegovina | 1 |
| bradesco | Bradesco | 1 |
| brancos | brancos | 1 |
| brasil | Brasil | 82 |
| brasil-politica | Brasil Política | 1 |
| brasilia | Brasília | 7 |
| bric | BRIC | 2 |
| brics | BRICs | 1 |
| brizola | Brizola | 1 |
| bruno-kazuhiro | Bruno Kazuhiro | 1 |
| bruxelas | Bruxelas | 1 |
| brzezinka | Brzezinka | 1 |
| btc | BTC | 22 |
| bullying | bullying | 1 |
| burguesia | burguesia | 2 |
| burocracia | burocracia | 1 |
| bush | Bush | 2 |
| cabral | Cabral | 1 |
| cabul | Cabul | 1 |
| cairo | Cairo | 3 |
| caixa-2 | caixa 2 | 1 |
| caixa-de-pandora | caixa de pandora | 1 |
| caixa-dois | caixa dois | 1 |
| calunia | calúnia | 1 |
| camara-de-vereadores | Câmara de Vereadores | 1 |
| camara-dos-depu | Câmara dos Depu | 0 |
| camara-dos-deputados | Câmara dos Deputados | 34 |
| camara-legislativa | Câmara Legislativa | 3 |
| camara-legislativa-do-distrito-federal | Câmara Legislativa do Distrito Federal | 7 |
| camboja | Camboja | 1 |
| campanha-eleitoral | campanha eleitoral | 33 |
| campanha-no-apoia-se | campanha no APOIA.se | 1 |
| campo-de-concentracao | campo de concentração | 1 |
| campo-de-exterminio | campo de extermínio | 1 |
| canada | Canadá | 4 |
| canal-do-prof-matheus | Canal do Prof. Matheus | 2 |
| canal-no-youtube | Canal no YouTube | 3 |
| candidato | candidato | 1 |
| candido-vaccarezza | Cândido Vaccarezza | 2 |
| capitalismo | capitalismo | 11 |
| carajas | Carajás | 1 |
| carga-tributaria | carga tributária | 6 |
| carisma | carisma | 1 |
| carlinhos-cachoeira | Carlinhos Cachoeira | 3 |
| carlos-lupi | Carlos Lupi | 3 |
| carlos-mario-velloso | Carlos Mário Velloso | 1 |
| carnaval | carnaval | 1 |
| carvao | carvão | 1 |
| casa-branca | Casa Branca | 3 |
| casa-civil | Casa Civil | 3 |
| casa-rosada | Casa Rosada | 1 |
| cass-r-sunstain | Cass R. Sunstain | 1 |
| caucaso | Cáucaso | 2 |
| caucaso-do-norte | Cáucaso do Norte | 1 |
| ccj | CCJ | 2 |
| censura | censura | 2 |
| centro | centro | 1 |
| certificado-digital | certificado digital | 2 |
| charges | charges | 2 |
| chave-privada | chave privada | 21 |
| chave-publica | chave pública | 21 |
| chechenia | Chechênia | 2 |
| chechenos | chechenos | 1 |
| chernobyl | Chernobyl | 1 |
| chile | Chile | 2 |
| china | China | 7 |
| cia | CIA | 1 |
| ciberseguranca | cibersegurança | 1 |
| cidadania | cidadania | 10 |
| cidadao | cidadão | 7 |
| cidadao-brasileiro | cidadão brasileiro | 2 |
| cidadaos | cidadãos | 2 |
| cidades-sustentaveis | cidades sustentáveis | 1 |
| ciencia-politica | Ciência Política | 14 |
| cientista-politico | cientista político | 2 |
| cinema | cinema | 1 |
| ciro-gomes | Ciro Gomes | 4 |
| civismo | civismo | 2 |
| cjeu | CJEU | 1 |
| classe-dirigente | classe dirigente | 5 |
| classe-media | classe média | 2 |
| claudio-weber-abramo | Claudio Weber Abramo | 1 |
| clausula-de-barreira | cláusula de barreira | 2 |
| cldf | CLDF | 4 |
| clentelismo | clentelismo | 1 |
| clientelismo | clientelismo | 3 |
| clima | clima | 2 |
| clinton | Clinton | 1 |
| cnj | CNJ | 2 |
| coalizao-parlamentar | coalizão parlamentar | 1 |
| codigo-civil | Código Civil | 1 |
| codigo-de-posturas | Código de Posturas | 1 |
| codigo-eleitoral | Código Eleitoral | 13 |
| codigo-florestal | Código Florestal | 1 |
| coima | coima | 0 |
| coimas | coimas | 1 |
| coisa-julgada | coisa julgada | 1 |
| coletividade | coletividade | 4 |
| coligacoes | coligações | 5 |
| coligacoes-partidarias | coligações partidárias | 7 |
| collor | Collor | 6 |
| colombia | Colômbia | 1 |
| comercio | comércio | 2 |
| comissao-da-verdade | Comissão da Verdade | 4 |
| comissao-de-constituicao-e-justica | Comissão de Constituição e Justiça | 7 |
| comissao-especial-de-direito-eleitoral | Comissão Especial de Direito Eleitoral | 1 |
| comissao-nacional-da-verdade | Comissão Nacional da Verdade | 1 |
| comissao-parlamentar-de-inquerito | Comissão Parlamentar de Inquérito | 8 |
| companheiros-empresarios | companheiros empresários | 1 |
| companhia-aerea | companhia aérea | 1 |
| compendio-cientifico | Compêndio Científico | 1 |
| compenhague | Compenhague | 1 |
| compliance | compliance | 1 |
| comuna-de-paris | Comuna de Paris | 1 |
| comunismo | comunismo | 7 |
| concentracao | concentração | 1 |
| conciliacao-nacional | conciliação nacional | 1 |
| conclusao | conclusão | 3 |
| concorrencia | concorrência | 1 |
| concursos | concursos | 3 |
| conformidade | conformidade | 1 |
| congresso-em-foco | Congresso em Foco | 1 |
| congresso-luso-brasileiro | Congresso Luso-Brasileiro | 1 |
| congresso-nacional | Congresso Nacional | 35 |
| conhecimento | conhecimento | 3 |
| consciencia | consciência | 1 |
| conselho-de-etica | Conselho de Ética | 3 |
| conselho-de-seguranca | Conselho de Segurança | 1 |
| conselho-nacional-de-justica | Conselho Nacional de Justiça | 1 |
| consent | consent | 1 |
| consentimento | consentimento | 23 |
| consolidacao-legislativa | consolidação legislativa | 1 |
| constitucional | Constitucional | 2 |
| constitucionalismo | constitucionalismo | 1 |
| constituicao | Constituição | 52 |
| constituicao-brasileira | Constituição brasileira | 11 |
| constituicao-de-1988 | constituição de 1988 | 3 |
| constituicao-de-portugal | Constituição de Portugal | 1 |
| constituicao-federal | Constituição Federal | 14 |
| constituicao-portuguesa | Constituição portuguesa | 1 |
| consulta-nacional | Consulta Nacional | 1 |
| consultoria-academica | consultoria acadêmica | 1 |
| consultoria-profissional | consultoria profissional | 1 |
| consumo | consumo | 1 |
| consumo-interno | consumo interno | 1 |
| contas-publicas | contas públicas | 1 |
| contrato | contrato | 1 |
| contrato-social | contrato social | 8 |
| contratos | contratos | 1 |
| contratualismo | contratualismo | 3 |
| contratualistas | contratualistas | 1 |
| controlador | controlador | 2 |
| controle-da-informacao | controle da informação | 1 |
| controllers | controllers | 2 |
| convencao-americana-de-direitos-humanos | Convenção Americana de Direitos Humanos | 1 |
| cookies | cookies | 1 |
| cooperacao | cooperação | 1 |
| cop-15 | COP 15 | 1 |
| copa | Copa | 4 |
| copa-2014 | Copa 2014 | 4 |
| copom | Copom | 1 |
| coreia-do-norte | Coreia do Norte | 1 |
| correio-braziliense | Correio Braziliense | 1 |
| corrupcao | corrupção | 15 |
| corte-interamericana | Corte Interamericana | 1 |
| costa-rica | Costa Rica | 1 |
| cotacao | cotação | 1 |
| cotacoes | cotações | 1 |
| cotas | cotas | 2 |
| cotas-raciais | cotas raciais | 1 |
| cpi | CPI | 13 |
| cracker | cracker | 1 |
| credit-suisse | Credit Suisse | 1 |
| criciuma | Criciúma | 1 |
| criptografia | criptografia | 21 |
| criptomoedas | criptomoedas | 22 |
| crise | crise | 6 |
| crise-economica | crise econômica | 4 |
| crise-institucional | crise institucional | 1 |
| crise-politica | crise política | 1 |
| cristianismo | Cristianismo | 2 |
| cristina-kirchner | Cristina Kirchner | 2 |
| cristo | Cristo | 1 |
| cristovam-buarque | Cristovam Buarque | 7 |
| crucificacao | crucificação | 1 |
| cruz-vermelha | Cruz Vermelha | 1 |
| cryptocurrencies | cryptocurrencies | 21 |
| cuba | Cuba | 2 |
| cultura | cultura | 0 |
| cunha | Cunha | 1 |
| curso | curso | 3 |
| curso-basico-de-ciencia-politica | Curso básico de Ciência Política | 1 |
| curso-de-ciencia-politica | Curso de Ciência Política | 1 |
| curso-de-metodologia-cientifica | curso de metodologia científica | 1 |
| cursos | cursos | 1 |
| dachau | Dachau | 1 |
| dados-anonimizados | dados anonimizados | 21 |
| dados-pessoais | dados pessoais | 22 |
| dados-pseudonimizados | dados pseudonimizados | 21 |
| daguestao | Daguestão | 1 |
| dalmo-de-abreu-dallari | Dalmo de Abreu Dallari | 1 |
| daniel-dantas | Daniel Dantas | 1 |
| data-breach | data breach | 0 |
| data-privacy | data privacy | 5 |
| data-protection | data protection | 14 |
| data-protection-authority | Data Protection Authority | 0 |
| data-protection-officer | Data Protection Officer | 16 |
| datafolha | Datafolha | 6 |
| dataprivacy | dataprivacy | 1 |
| dataprotection | dataprotection | 1 |
| debate | debate | 6 |
| declaracao-universal-dos-direitos-humanos | Declaração Universal dos Direitos Humanos | 1 |
| delubio | Delúbio | 1 |
| delubio-soares | Delúbio Soares | 1 |
| dem | DEM | 29 |
| demagogia | demagogia | 4 |
| democracia | democracia | 34 |
| democracia-critica | democracia crítica | 1 |
| democracia-digital | democracia digital | 1 |
| democracia-direta | democracia direta | 3 |
| democracia-elitista | democracia elitista | 2 |
| democracia-formal | democracia formal | 2 |
| democracia-indireta | democracia indireta | 2 |
| democracia-liberal | democracia liberal | 2 |
| democracia-material | democracia material | 2 |
| democracia-social | democracia social | 2 |
| democracia-socialista | democracia socialista | 1 |
| democracia-substancial | democracia substancial | 2 |
| democratas | Democratas | 3 |
| democraticidade | democraticidade | 1 |
| denuncias | denúncias | 1 |
| departamento-intersindical-de-assessoria-parlamentar | Departamento Intersindical de Assessoria Parlamentar | 1 |
| deputado-distrital | deputado distrital | 2 |
| deputado-estadual | deputado estadual | 2 |
| deputado-federal | deputado federal | 3 |
| deputados | deputados | 3 |
| desarmamento | desarmamento | 2 |
| desemprego | desemprego | 1 |
| desenvolvimento | desenvolvimento | 4 |
| desigualdade | desigualdade | 1 |
| desigualdade-economica | desigualdade econômica | 1 |
| desigualdades-sociais | desigualdades sociais | 18 |
| desilusao | desilusão | 1 |
| desilusao-politica | desilusão política | 1 |
| despotismo-democratico | despotismo democrático | 8 |
| desrespeito | desrespeito | 1 |
| deus | Deus | 2 |
| dever-fundamental | dever fundamental | 1 |
| df | DF | 11 |
| dia-da-vitoria | Dia da Vitória | 1 |
| diap | Diap | 1 |
| dicas | dicas | 3 |
| dicas-de-estudo | dicas de estudo | 12 |
| dignidade | dignidade | 3 |
| dignidade-da-pessoa-humana | dignidade da pessoa humana | 1 |
| dignidade-humana | dignidade humana | 5 |
| dilma | Dilma | 100 |
| dilma-rousseff | Dilma Rousseff | 105 |
| dinamarca | Dinamarca | 1 |
| dirceu | Dirceu | 2 |
| direita | direita | 7 |
| direito | Direito | 64 |
| direito-a-felicidade | direito à felicidade | 1 |
| direito-a-saude | direito à saúde | 1 |
| direito-ambiental | Direito Ambiental | 4 |
| direito-civil | Direito Civil | 3 |
| direito-constitucional | Direito Constitucional | 30 |
| direito-de-familia | Direito de Família | 1 |
| direito-digital | direito digital | 1 |
| direito-do-consumidor | direito do consumidor | 1 |
| direito-do-trabalho | direito do trabalho | 1 |
| direito-e-moral | Direito e Moral | 1 |
| direito-e-tecnologia | Direito e Tecnologia | 21 |
| direito-eleitoral | Direito Eleitoral | 30 |
| direito-internacional | Direito Internacional | 1 |
| direito-penal | Direito Penal | 5 |
| direito-penal-eleitoral | Direito Penal Eleitoral | 1 |
| direito-positivo | direito positivo | 2 |
| direitos | direitos | 25 |
| direitos-civis | direitos civis | 1 |
| direitos-de-primeira-dimensao | direitos de primeira dimensão | 2 |
| direitos-de-primeira-geracao | direitos de primeira geração | 1 |
| direitos-de-segunda-dimensao | direitos de segunda dimensão | 2 |
| direitos-de-segunda-geracao | direitos de segunda geração | 1 |
| direitos-fundamentais | direitos fundamentais | 40 |
| direitos-humanos | direitos humanos | 16 |
| direitos-individuais | direitos individuais | 1 |
| direitos-naturais | direitos naturais | 2 |
| direitos-politicos | direitos políticos | 10 |
| direitos-sociais | direitos sociais | 3 |
| diretas-ja | Diretas Já | 1 |
| diretiva-da-uniao-europeia | diretiva da União Europeia | 21 |
| disciplina-partidaria | disciplina partidária | 6 |
| discriminacao | discriminação | 1 |
| distribuicao-de-funcoes | distribuição de funções | 2 |
| distribuicao-de-poderes | distribuição de poderes | 2 |
| distrito-federal | Distrito Federal | 19 |
| ditadura | ditadura | 32 |
| ditadura-militar | ditadura militar | 9 |
| ditadura-militar-argentina | ditadura militar argentina | 2 |
| diversidade | diversidade | 1 |
| diversos | diversos | 1 |
| divida-externa | dívida externa | 1 |
| dmitrii-medvedev | Dmitrii Medvedev | 2 |
| dolar | dólar | 2 |
| dominacao | dominação | 2 |
| doutorado | doutorado | 3 |
| doutoramento | doutoramento | 3 |
| dpa | DPA | 2 |
| dpia | DPIA | 3 |
| dpo | DPO | 16 |
| dpo-2 | DPO | 0 |
| durval-barbosa | Durval Barbosa | 2 |
| dworkin | Dworkin | 1 |
| e-residency | e-Residency | 2 |
| ebook | eBook | 3 |
| ebooks | eBooks | 2 |
| economia | economia | 11 |
| economia-brasileira | economia brasileira | 1 |
| economist | Economist | 2 |
| edison-lobao | Edison Lobão | 1 |
| editora-vestnik | Editora Vestnik | 1 |
| edp | EDP | 2 |
| edps | EDPS | 1 |
| eduardo-campos | Eduardo Campos | 1 |
| eduardo-cunha | Eduardo Cunha | 1 |
| educacao | educação | 18 |
| eficiencia | eficiência | 1 |
| egito | Egito | 10 |
| eike-batista | Eike Batista | 1 |
| eixo | Eixo | 1 |
| elegibilidade | elegibilidade | 1 |
| eleicao-federal | eleição federal | 7 |
| eleicao-parlamentar | eleição parlamentar | 5 |
| eleicao-presidencial | eleição presidencial | 53 |
| eleicoes | eleições | 134 |
| eleicoes-1982 | Eleições 1982 | 1 |
| eleicoes-2010 | eleições 2010 | 61 |
| eleicoes-2012 | eleições 2012 | 9 |
| eleicoes-2014 | eleições 2014 | 3 |
| eleicoes-diretas | eleições diretas | 2 |
| eleicoes-indiretas | eleições indiretas | 2 |
| eleicoes-municipais | eleições municipais | 1 |
| eleicoes-no-brasil | Eleições No Brasil | 8 |
| eleitor | eleitor | 5 |
| eleitorado | eleitorado | 15 |
| eleitos | eleitos | 1 |
| eletrobras | Eletrobras | 1 |
| elites | elites | 3 |
| embraer | Embraer | 1 |
| emc | EMC | 1 |
| emellin-de-oliveira | Emellin de Oliveira | 1 |
| emergentes | emergentes | 1 |
| emigracao | emigração | 1 |
| empregabilidade | empregabilidade | 1 |
| emprego | emprego | 2 |
| empresas-de-internet | empresas de internet | 1 |
| eneas | Eneas | 1 |
| energia | energia | 3 |
| energia-eolica | energia eólica | 2 |
| energia-fossil | energia fóssil | 2 |
| energia-nuclear | energia nuclear | 2 |
| energia-solar | energia solar | 2 |
| enquete | enquete | 1 |
| ensino | ensino | 2 |
| ensino-juridico | ensino jurídico | 3 |
| entrevista | entrevista | 1 |
| entrevistas | entrevistas | 1 |
| epd | EPD | 0 |
| epoca | Época | 1 |
| equador | Equador | 1 |
| erdogan | Erdogan | 1 |
| eric-hobsbawm | Eric Hobsbawm | 1 |
| es | ES | 0 |
| escandalo | escândalo | 4 |
| escolha | escolha | 2 |
| escolha-fundamental | escolha fundamental | 1 |
| escolha-moral | escolha moral | 1 |
| espanha | Espanha | 2 |
| esperanca | esperança | 1 |
| espirito-santo | Espírito Santo | 0 |
| esquerda | esquerda | 8 |
| esquerda-direita-brasil | Esquerda Direita Brasil | 1 |
| estadao | Estadão | 2 |
| estado | estado | 43 |
| estado-absolutista | Estado absolutista | 2 |
| estado-absoluto | Estado absoluto | 4 |
| estado-contemporaneo | Estado contemporâneo | 2 |
| estado-de-natureza | estado de natureza | 6 |
| estado-de-sociedade | estado de sociedade | 6 |
| estado-democratico | estado democrático | 31 |
| estado-democratico-de-direito | Estado Democrático de Direito | 31 |
| estado-liberal | Estado liberal | 5 |
| estado-moderno | estado moderno | 16 |
| estado-policial | Estado policial | 1 |
| estado-social | Estado social | 1 |
| estado-social-e-democratico | Estado Social e Democrático | 1 |
| estados-unidos | Estados Unidos | 46 |
| estagio | estágio | 1 |
| estagnacao | estagnação | 1 |
| estatistica | estatistica | 1 |
| estatuto-das-cidades | Estatuto das Cidades | 1 |
| estatuto-do-idoso | Estatuto do Idoso | 1 |
| estudo | estudo | 16 |
| estudos | estudos | 9 |
| estudos-eleitorais | Estudos Eleitorais | 1 |
| estudos-luso-brasileiro | Estudos Luso-Brasileiro | 1 |
| etc | ETC | 21 |
| eth | ETH | 21 |
| ethereum | Ethereum | 21 |
| ethereum-classic | Ethereum Classic | 21 |
| etica | ética | 6 |
| eu-nao-sabia | eu não sabia | 1 |
| eua | EUA | 50 |
| euro | euro | 1 |
| europa | Europa | 27 |
| european-union | European Union | 1 |
| eventos | eventos | 1 |
| evo-morales | Evo Morales | 1 |
| exame-da-oab | Exame da OAB | 1 |
| exame-da-ordem | Exame da Ordem | 1 |
| executivo | Executivo | 25 |
| exercito-vermelho | Exército Vermelho | 2 |
| exploracao | exploração | 2 |
| fab | FAB | 1 |
| facebook | Facebook | 9 |
| faculdade-projecao | Faculdade Projeção | 2 |
| faixa-de-gaza | Faixa de Gaza | 2 |
| familia | família | 1 |
| familias-paralelas | famílias paralelas | 1 |
| famosos | famosos | 1 |
| favela | favela | 2 |
| fdul | FDUL | 1 |
| fe | fé | 1 |
| federacao | federação | 2 |
| federacao-da-russia | Federação da Rússia | 7 |
| federalismo | federalismo | 3 |
| federalistas | Federalistas | 2 |
| feios | feios | 1 |
| felicidade | Felicidade | 1 |
| fernando-collor | Fernando Collor | 4 |
| fernando-henrique-cardoso | Fernando Henrique Cardoso | 24 |
| fernando-pimentel | Fernando Pimentel | 1 |
| fhc | FHC | 26 |
| ficha-limpa | Ficha Limpa | 21 |
| fidel-castro | Fidel Castro | 1 |
| fidelidade-partidaria | fidelidade partidária | 7 |
| fifa | FIFA | 1 |
| filosofia | filosofia | 3 |
| filosofia-moral | filosofia moral | 1 |
| filosofo | filósofo | 1 |
| fim-da-historia | fim da história | 1 |
| fim-do-voto-obrigatorio | fim do voto obrigatório | 1 |
| financial-times | Financial Times | 2 |
| financiamento-coletivo | financiamento coletivo | 1 |
| financiamento-coletivo-recorrente | financiamento coletivo recorrente | 1 |
| financiamento-de-campanha | financiamento de campanha | 4 |
| financiamento-privado | financiamento privado | 1 |
| financiamento-publico | financiamento público | 4 |
| fines | fines | 1 |
| fisiologismo | fisiologismo | 1 |
| florenca | Florença | 2 |
| floresta-amazonica | floresta amazônica | 1 |
| fmi | FMI | 5 |
| folha | Folha | 11 |
| folha-de-s-paulo | Folha de S.Paulo | 13 |
| folha-de-sao-paulo | Folha de São Paulo | 11 |
| fome | fome | 1 |
| forca-aerea-brasileira | Força Aérea Brasileira | 1 |
| forcas-armadas | Forças Armadas | 2 |
| forma-de-governo | forma de governo | 1 |
| formacao-pedadogica | formação pedadógica | 1 |
| formas-de-governo | formas de governo | 4 |
| formatacao | formatação | 7 |
| formatacao-de-trabalhos | formatação de trabalhos | 3 |
| formatacao-de-trabalhos-academicos | formatação de trabalhos acadêmicos | 3 |
| formato-digital | formato digital | 3 |
| fortuna | fortuna | 4 |
| franca | França | 15 |
| franceses | franceses | 1 |
| frank | Frank | 1 |
| frank-underwood | Frank Underwood | 1 |
| fsb | FSB | 1 |
| fukushima | Fukushima | 1 |
| fundacao-konrad-adenauer | Fundação Konrad Adenauer | 1 |
| fundo-monetario-internacional | Fundo Monetário Internacional | 2 |
| futebol | futebol | 2 |
| g-8 | G-8 | 1 |
| g20 | G20 | 2 |
| g8 | G8 | 1 |
| gagarin | Gagarin | 1 |
| gandhi | Gandhi | 1 |
| gasoduto | gasoduto | 1 |
| gasto-publico | gasto público | 1 |
| gdf | GDF | 7 |
| gdpr | GDPR | 37 |
| general-data-protection-regulation | General Data Protection Regulation | 24 |
| genesis | Gênesis | 1 |
| genocidio | genocídio | 2 |
| george-bush | George Bush | 3 |
| georgia | Geórgia | 1 |
| geraldo-alckmin | Geraldo Alckmin | 6 |
| getulio-vargas | Getúlio Vargas | 3 |
| gilberto-kassab | Gilberto Kassab | 7 |
| gilmar-mendes | Gilmar Mendes | 1 |
| globo | Globo | 2 |
| go | GO | 1 |
| goias | Goiás | 1 |
| golpe-de-estado | golpe de estado | 5 |
| golpe-militar | golpe militar | 4 |
| golpe-militar-de-1964 | golpe militar de 1964 | 4 |
| google | Google | 3 |
| google-brasil | Google Brasil | 1 |
| google-play | Google Play | 1 |
| gorbachev | Gorbachev | 2 |
| gordon-brown | Gordon Brown | 1 |
| governabilidade | governabilidade | 3 |
| governador | governador | 2 |
| governanca | governança | 1 |
| governo | governo | 15 |
| governo-brasileiro | governo brasileiro | 3 |
| governo-civil | governo civil | 1 |
| governo-do-distrito-federal | Governo do Distrito Federal | 13 |
| governo-federal | Governo Federal | 2 |
| governo-socialista | governo socialista | 2 |
| gra-bretanha | Grã-Bretanha | 1 |
| gramsci | Gramsci | 1 |
| gratis | grátis | 1 |
| gratuito | gratuito | 1 |
| grecia | Grécia | 6 |
| greece | Greece | 1 |
| grupos-de-pressao | grupos de pressão | 1 |
| guerra | guerra | 1 |
| guerra-fria | Guerra Fria | 5 |
| guido-mantega | Guido Mantega | 2 |
| gustavo-zagrebelsky | Gustavo Zagrebelsky | 1 |
| habitos-de-estudo | hábitos de estudo | 13 |
| hacker | hacker | 1 |
| haiti | Haiti | 2 |
| hamas | Hamas | 1 |
| hanna-pitkin | Hanna Pitkin | 1 |
| hannah-arendt | Hannah Arendt | 1 |
| hash | hash | 21 |
| hash-256 | hash 256 | 21 |
| hegemonia | hegemonia | 1 |
| helen-joyce | Helen Joyce | 1 |
| helmut-kohl | Helmut Kohl | 3 |
| heloisa-helena | Heloísa Helena | 1 |
| henrique-meirelles | Henrique Meirelles | 2 |
| heranca-maldita | herança maldita | 1 |
| hermeneutica | hermenêutica | 1 |
| hermeneutica-filosofica | hermenêutica filosófica | 1 |
| hezbollah | Hezbollah | 1 |
| hipocrisia | hipocrisia | 1 |
| historia | história | 2 |
| hitler | Hitler | 4 |
| hobb | Hobb | 0 |
| hobbes | Hobbes | 12 |
| hobbes-absolutismo | Hobbes absolutismo | 1 |
| hobbes-ciencia-politica | Hobbes Ciência Política | 2 |
| hobbes-contrato-social | Hobbes Contrato Social | 2 |
| hobbes-direito | Hobbes direito | 2 |
| hobbes-direito-natural | Hobbes direito natural | 2 |
| hobbes-estado | Hobbes Estado | 2 |
| hobbes-leviata | Hobbes Leviatã | 1 |
| hobbes-locke-rousseau | Hobbes Locke Rousseau | 2 |
| hobbes-politica | Hobbes política | 2 |
| hobbes-resumo | Hobbes resumo | 2 |
| hobbesianismo | hobbesianismo | 1 |
| hobbesiano | hobbesiano | 1 |
| holocausto | Holocausto | 7 |
| homem-aranha | Homem-Aranha | 1 |
| homofobia | homofobia | 1 |
| homossexuais | homossexuais | 1 |
| honduras | Honduras | 1 |
| hosni-mubarak | Hosni Mubarak | 2 |
| house-of-cards | House of Cards | 1 |
| hugo-chavez | Hugo Chávez | 1 |
| iapp | IAPP | 1 |
| ibooks | iBooks | 1 |
| ibooks-store | iBooks Store | 1 |
| ibope | Ibope | 4 |
| ibpt | IBPT | 1 |
| idade-media | Idade Média | 2 |
| ideli-salvatti | Ideli Salvatti | 1 |
| ideologia | ideologia | 7 |
| ideologias | ideologias | 2 |
| idh | IDH | 3 |
| igreja | Igreja | 4 |
| igreja-catolica | Igreja Católica | 1 |
| igreja-ortodoxa-russa | Igreja Ortodoxa Russa | 1 |
| igualdade | igualdade | 8 |
| ii-congresso-luso-brasileiro | II Congresso Luso-Brasileiro | 1 |
| iluminismo | Iluminismo | 1 |
| imigracao | imigração | 1 |
| immanuel-kant | Immanuel Kant | 1 |
| imoralidade | imoralidade | 16 |
| impeachment | impeachment | 4 |
| imperio-russo | Império Russo | 2 |
| impostos | impostos | 4 |
| imprensa | imprensa | 4 |
| impunidade | impunidade | 2 |
| incompetencia | incompetência | 1 |
| inconstitucionalidade | inconstitucionalidade | 2 |
| indenizacoes | indenizações | 1 |
| independencia-americana | independência americana | 1 |
| india | Índia | 3 |
| indice | índice | 3 |
| indice-de-desenvolvimento-humano | Índice de Desenvolvimento Humano | 3 |
| inflacao | inflação | 5 |
| inflacao-legislativa | inflação legislativa | 1 |
| influencia | influência | 1 |
| informacao | informação | 1 |
| infracao | infração | 1 |
| infraero | Infraero | 2 |
| infraestrutura | infraestrutura | 3 |
| inglaterra | Inglaterra | 2 |
| inguchetia | Inguchétia | 1 |
| instagram | Instagram | 3 |
| instituicoes-politicas | instituições políticas | 3 |
| instituto-brasileiro-de-planejamento | Instituto Brasileiro de Planejamento | 1 |
| instituto-de-pesquisa-economica-aplicada | Instituto de Pesquisa Econômica Aplicada | 2 |
| inteligentes | inteligentes&#92; | 1 |
| interesse-legitimo | interesse legítimo | 21 |
| internet | internet | 6 |
| intervencao-federal | intervenção federal | 2 |
| intervencao-militar | intervenção militar | 1 |
| intolerancia | intolerância | 2 |
| introducao | introdução | 3 |
| ipad | iPad | 4 |
| ipea | IPEA | 5 |
| iphone | iPhone | 2 |
| ipi | IPI | 1 |
| ipod | iPod | 2 |
| ipod-touch | iPod Touch | 2 |
| ira | Irã | 3 |
| islamismo | Islamismo | 6 |
| israel | Israel | 4 |
| itaipu | Itaipu | 2 |
| italia | Itália | 7 |
| itamar | Itamar | 1 |
| itamar-franco | Itamar Franco | 1 |
| itau-unibanco | Itaú Unibanco | 1 |
| iugoslavia | Iugoslávia | 1 |
| ivan-o-terrivel | Ivan o Terrível | 1 |
| ives-gandra-da-silva-martins | Ives Gandra da Silva Martins | 1 |
| jader-barbalho | Jader Barbalho | 2 |
| jair-bolsonaro | Jair Bolsonaro | 1 |
| james-madison | James Madison | 1 |
| jango | Jango | 1 |
| japao | Japão | 3 |
| jawaharlal-nehru | Jawaharlal Nehru | 1 |
| jean-jacques-rousseau | Jean-Jacques Rousseau | 3 |
| jeitinho | jeitinho | 2 |
| jeitinho-brasileiro | jeitinho brasileiro | 1 |
| joao-goulart | João Goulart | 1 |
| joaquim-barbosa | Joaquim Barbosa | 3 |
| joaquim-roriz | Joaquim Roriz | 16 |
| jogo-politico | jogo político | 30 |
| jogo-sujo | jogo sujo | 1 |
| john-jay | John Jay | 1 |
| john-locke | John Locke | 7 |
| jornais | jornais | 3 |
| jornal-nacional | Jornal Nacional | 1 |
| jornalismo | jornalismo | 4 |
| jose-dirceu | José Dirceu | 2 |
| jose-roberto-arruda | José Roberto Arruda | 10 |
| jose-sarney | José Sarney | 10 |
| jose-serra | José Serra | 51 |
| joseph-proudhon | Joseph Proudhon | 1 |
| jr | Jr | 1 |
| judaismo | judaísmo | 2 |
| judeus | judeus | 1 |
| judiciario | Judiciário | 19 |
| juiz | juiz | 1 |
| jurisdicao-constitucional | Jurisdição constitucional | 1 |
| jurisprudencia | jurisprudência | 2 |
| jurista | jurista | 1 |
| juros | juros | 3 |
| juscelino | Juscelino | 1 |
| juscelino-kubitschek | Juscelino Kubitschek | 1 |
| justica | Justiça | 11 |
| justica-eleitoral | Justiça Eleitoral | 15 |
| juventude | juventude | 2 |
| kaczynski | Kaczynski | 1 |
| kant | Kant | 3 |
| karl-marx | Karl Marx | 2 |
| kassab | Kassab | 6 |
| katyn | Katyn | 1 |
| kgb | KGB | 2 |
| khadafi | Khadafi | 1 |
| kiev | Kiev | 2 |
| kirchner | Kirchner | 2 |
| kohl | Kohl | 2 |
| kony | kony | 1 |
| kremlin | Kremlin | 3 |
| larry-diamond | Larry Diamond | 1 |
| lava-jato | Lava Jato | 1 |
| le-pen | Le Pen | 2 |
| lech-kaczynski | Lech Kaczynski | 1 |
| ledger | ledger | 21 |
| legislacao | legislação | 2 |
| legislacao-eleitoral | legislação eleitoral | 12 |
| legislador | legislador | 1 |
| legislativo | Legislativo | 22 |
| legitimidade | legitimidade | 3 |
| lei | lei | 2 |
| lei-de-acesso-a-informacao | Lei de Acesso à Informação | 1 |
| lei-de-anistia | Lei de Anistia | 1 |
| lei-de-nacionalidade-portuguesa | Lei de Nacionalidade Portuguesa | 1 |
| lei-geral-de-protecao-de-dados | Lei Geral de Proteção de Dados | 1 |
| lei-no-12-5272011 | Lei nº 12.527/2011 | 1 |
| leitura | leitura | 1 |
| lenin | Lênin | 1 |
| leonardo-prudente | Leonardo Prudente | 1 |
| leonel-brizola | Leonel Brizola | 1 |
| leste-europeu | Leste Europeu | 3 |
| leviata | Leviatã | 1 |
| lewandowski | Lewandowski | 1 |
| lgbtq | LGBTQ | 1 |
| lgpd | LGPD | 15 |
| libano | Líbano | 1 |
| liberalismo | liberalismo | 19 |
| liberdade | liberdade | 20 |
| liberdade-de-expressao | liberdade de expressão | 2 |
| liberdade-individual | liberdade individual | 1 |
| libia | Líbia | 3 |
| liga-arabe | Liga Árabe | 1 |
| lisboa | Lisboa | 7 |
| lista-aberta | lista aberta | 2 |
| lista-fechada | lista fechada | 5 |
| litecoin | Litecoin | 21 |
| livro | livro | 21 |
| livro-digital | livro digital | 7 |
| livros | livros | 24 |
| locke | Locke | 9 |
| locke-ciencia-politica | Locke Ciência Política | 1 |
| locke-contrato-social | Locke Contrato Social | 1 |
| locke-direito | Locke direito | 1 |
| locke-direito-natural | Locke direito natural | 1 |
| locke-estado | Locke Estado | 1 |
| locke-politica | Locke política | 1 |
| locke-resumo | Locke resumo | 1 |
| logotipo | logotipo | 1 |
| loja | Loja | 1 |
| loja-online | Loja Online | 1 |
| londres | Londres | 2 |
| louis-althusser | Louis Althusser | 1 |
| ltc | LTC | 21 |
| luiz-fux | Luiz Fux | 1 |
| luiza-erundina | Luiza Erundina | 1 |
| lula | Lula | 92 |
| lupi | Lupi | 3 |
| luxor | Luxor | 2 |
| ma-vontade | má vontade | 1 |
| maastricht | Maastricht | 1 |
| macron | Macron | 1 |
| madri | Madri | 1 |
| maduro | Maduro | 1 |
| magna-carta | Magna Carta | 1 |
| magna-charta-libertatum | Magna Charta Libertatum | 1 |
| mahatma-gandhi | Mahatma Gandhi | 1 |
| mahmoud-ahmadinejad | Mahmoud Ahmadinejad | 2 |
| maioria | maioria | 1 |
| maioridade-penal | maioridade penal | 1 |
| mais-valia | mais-valia | 1 |
| malta | Malta | 1 |
| maluf | Maluf | 2 |
| mandato | mandato | 1 |
| maneira-gratuita | maneira gratuita | 1 |
| manifestacoes | manifestações | 4 |
| manipulacao | manipulação | 3 |
| maniqueismo | maniqueísmo | 1 |
| manoela-davila | Manoela d'Ávila | 1 |
| mantega | Mantega | 2 |
| maos-limpas | Mãos Limpas | 1 |
| maquiavel | Maquiavel | 13 |
| maranhao | Maranhão | 1 |
| marco-aurelio-mello | Marco Aurélio Mello | 1 |
| marina | Marina | 18 |
| marina-silva | Marina Silva | 22 |
| mario-covas | Mario Covas | 1 |
| marketing-eleitoral | marketing eleitoral | 6 |
| marketing-politico | marketing político | 1 |
| marrocos | Marrocos | 1 |
| martin-luther-king | Martin Luther King | 1 |
| marvel | Marvel | 1 |
| marx | Marx | 3 |
| material-nuclear | material nuclear | 2 |
| max-weber | Max Weber | 4 |
| mcce | MCCE | 1 |
| mcdonalds | McDonald's | 1 |
| mec | MEC | 2 |
| medida-provisoria | Medida Provisória | 3 |
| medvedev | Medvedev | 2 |
| meio-ambiente | meio ambiente | 8 |
| meios-de-comunicacao | meios de comunicação | 1 |
| menos-valia | menos-valia | 1 |
| mensalao | mensalão | 9 |
| mentalidade | mentalidade | 1 |
| mercadante | Mercadante | 2 |
| mercado | mercado | 1 |
| merkel | Merkel | 4 |
| messianismo | messianismo | 1 |
| messianismo-juridico | messianismo jurídico | 1 |
| mestrado | mestrado | 3 |
| metodologia | metodologia | 6 |
| metodologia-cienitfica | metodologia cienítfica | 1 |
| metodologia-cientifica | metodologia científica | 2 |
| metodologia-de-pesquisa | metodologia de pesquisa | 1 |
| metro | metrô | 3 |
| mexico | México | 1 |
| mg | MG | 1 |
| michael-sandel | Michael Sandel | 1 |
| michel-temer | Michel Temer | 6 |
| midia | mídia | 25 |
| migracao | migração | 1 |
| mikhail-gorbachev | Mikhail Gorbachev | 5 |
| milagre-brasileiro | milagre brasileiro | 1 |
| militancia | Militância | 1 |
| militares | militares | 3 |
| militarismo | militarismo | 1 |
| minaretes | minaretes | 1 |
| minas-gerais | Minas Gerais | 2 |
| mineracao | mineração | 22 |
| minimo-existencial | mínimo existencial | 1 |
| minimo-social | mínimo social | 1 |
| ministerio-da-educacao | Ministério da Educação | 1 |
| ministerio-publico | Ministério Público | 9 |
| ministerio-publico-eleitoral | Ministério Público Eleitoral | 1 |
| ministro-ayres-britto | Ministro Ayres Britto | 2 |
| minoria | minoria | 1 |
| minorias | minorias | 2 |
| mirian-leitao | Mirian Leitão | 1 |
| mitterand | Mitterand | 1 |
| mobilidade-social | mobilidade social | 1 |
| mobilizacao | mobilização | 1 |
| moeda-digital | moeda digital | 21 |
| moedas-digitais | moedas digitais | 22 |
| moises | Moisés | 1 |
| montesquieu | Montesquieu | 12 |
| moral | moral | 3 |
| moralidade | moralidade | 6 |
| moscou | Moscou | 6 |
| movimento-de-combate-a-corrupcao-eleitoral | Movimento de Combate à Corrupção Eleitoral | 2 |
| movimentos-sociais | movimentos sociais | 1 |
| mst | MST | 1 |
| muamar-khadafi | Muamar Khadafi | 1 |
| mubarak | Mubarak | 2 |
| muculmanos | muçulmanos | 5 |
| mudanca | mudança | 2 |
| mudanca-climatica | mudança climática | 3 |
| mudanca-politica | mudança política | 1 |
| mudancas | mudanças | 6 |
| multa | multa | 0 |
| multas | multas | 4 |
| multinacionais | multinacionais | 1 |
| muro | muro | 1 |
| muro-de-berlim | Muro de Berlim | 3 |
| nacao | nação | 1 |
| nacionalismo | nacionalismo | 1 |
| nao-retrocesso | não-retrocesso | 1 |
| natal | Natal | 1 |
| national-security-archive | national security archive | 1 |
| nazismo | nazismo | 6 |
| negros | negros | 2 |
| nelb | NELB | 3 |
| nelson-mandela | Nelson Mandela | 1 |
| neoconstitucionalismo | neoconstitucionalismo | 1 |
| neoliberalismo | neoliberalismo | 2 |
| nepotismo | nepotismo | 1 |
| newt-gingrich | newt gingrich | 1 |
| nice | Nice | 1 |
| nicolas-sarkozy | Nicolas Sarkozy | 1 |
| nivel-de-protecao | nível de proteção | 1 |
| noblat | Noblat | 1 |
| norberto-bobbio | Norberto Bobbio | 5 |
| normalizacao | normalização | 1 |
| normas-da-abnt | normas da ABNT | 9 |
| noticias | notícias | 2 |
| nova-york | Nova York | 1 |
| nova-zelandia | Nova Zelândia | 1 |
| novo-logotipo | novo logotipo | 1 |
| nucleo-de-estudos-luso-brasileiro | Núcleo de Estudos Luso-Brasileiro | 2 |
| nulidade | nulidade | 1 |
| o-estado-de-s-paulo | O Estado de S.Paulo | 5 |
| o-estado-de-sao-paulo | O Estado de São Paulo | 5 |
| o-globo | O Globo | 1 |
| o-pequeno-principe | O Pequeno Príncipe | 1 |
| o-principe | O Príncipe | 6 |
| oab | OAB | 9 |
| obama | Obama | 9 |
| obras | obras | 1 |
| ocde | OCDE | 1 |
| ocidente | Ocidente | 3 |
| ofensa | ofensa | 1 |
| olimpiadas | Olimpíadas | 1 |
| ongs | ONGs | 1 |
| onu | ONU | 9 |
| operacao-castelo-de-areia | Operação Castelo de Areia | 1 |
| operadores-do-direito | operadores do Direito | 2 |
| opiniao-publica | opinião pública | 3 |
| oportunidade | oportunidade | 1 |
| oposicao | oposição | 18 |
| opressao | opressão | 1 |
| orcamento | orçamento | 2 |
| ordem-dos-advogados-do-brasil | Ordem dos Advogados do Brasil | 8 |
| orestes-quercia | Orestes Quércia | 1 |
| organizacao-das-nacoes-unidas | Organização das Nações Unidas | 5 |
| organizacao-para-a-cooperacao-e-o-desenvolvimento-economico | Organização para a Cooperação e o Desenvolvimento Econômico | 1 |
| oriente-medio | Oriente Médio | 3 |
| orlando-silva | Orlando Silva | 1 |
| orlando-zapata | Orlando Zapata | 1 |
| os-artigos-federalistas | Os artigos federalistas | 3 |
| os-federalistas | Os federalistas | 2 |
| oscip | OSCIP | 1 |
| oscs | oscs | 1 |
| ospb | OSPB | 1 |
| ossetia-do-sul | Ossétia do Sul | 1 |
| oswiecim | Oswiecim | 1 |
| otan | OTAN | 1 |
| pac | PAC | 4 |
| pacto-de-varsovia | Pacto de Varsóvia | 1 |
| pacto-federativo | pacto federativo | 1 |
| pacto-social | pacto social | 2 |
| paixao-de-cristo | paixão de Cristo | 1 |
| palacio-do-planalto | Palácio do Planalto | 9 |
| palestina | Palestina | 2 |
| palestinos | palestinos | 1 |
| palestras | palestras | 1 |
| palocci | Palocci | 5 |
| panetonegate | panetonegate | 1 |
| paquistao | Paquistão | 3 |
| para | Pará | 1 |
| parada-gay | Parada Gay | 1 |
| paralisia-institucional | paralisia institucional | 1 |
| paris | Paris | 2 |
| parlamentar | parlamentar | 9 |
| parlamentarismo | parlamentarismo | 6 |
| parlamento | Parlamento | 3 |
| parlamento-europeu | Parlamento Europeu | 2 |
| participacao | participação | 4 |
| participacao-politica | participação política | 15 |
| partido-politico | partido político | 13 |
| partidos-politicos | partidos políticos | 68 |
| paternalismo | paternalismo | 1 |
| patrimonialismo | patrimonialismo | 3 |
| patrimonio-cultural | patrimônio cultural | 1 |
| paulo-francis | Paulo Francis | 1 |
| paulo-henrique-amorim | Paulo Henrique Amorim | 1 |
| paulo-maluf | Paulo Maluf | 2 |
| paulo-maluf-governador | Paulo Maluf Governador | 1 |
| paz | paz | 2 |
| pcc | PCC | 1 |
| pcdob | PCdoB | 3 |
| pdf | PDF | 1 |
| pdt | PDT | 3 |
| pentagono | Pentágono | 1 |
| personalismo | personalismo | 4 |
| perspectiva-politica | Perspectiva Política | 3 |
| peru | Peru | 2 |
| pesquisa-cientifica | pesquisa científica | 3 |
| pesquisa-de-campo | pesquisa de campo | 4 |
| pesquisas-eleitorais | pesquisas eleitorais | 15 |
| peter-kornbluh | peter kornbluh | 1 |
| peter-parker | Peter Parker | 1 |
| petistas | petistas | 2 |
| petrobras | Petrobras | 9 |
| petroleo | petróleo | 3 |
| pf | PF | 1 |
| phs | PHS | 1 |
| pib | PIB | 2 |
| pilatos | Pilatos | 1 |
| pimentel | Pimentel | 1 |
| pitkin | Pitkin | 1 |
| pizza | pizza | 1 |
| pl | PL | 1 |
| plano-real | Plano Real | 1 |
| platao | Platão | 4 |
| plc-122 | PLC 122 | 1 |
| plebiscito | plebiscito | 4 |
| plinio | Plínio | 3 |
| pmdb | PMDB | 42 |
| pneus | pneus | 1 |
| pobres | pobres | 7 |
| pobreza | pobreza | 1 |
| poder | poder | 4 |
| poder-economico | poder econômico | 1 |
| poder-executivo | poder Executivo | 26 |
| poder-judiciario | poder Judiciário | 19 |
| poder-legislativo | poder Legislativo | 25 |
| poder-politico | poder político | 1 |
| polibio | Políbio | 1 |
| policia-federal | Polícia Federal | 8 |
| politica | política | 9 |
| politica-brasileira | política brasileira | 9 |
| politica-externa | política externa | 0 |
| politicagem | politicagem | 1 |
| political-insight | political insight | 1 |
| politico | político | 1 |
| politicos | políticos | 1 |
| polonia | Polônia | 7 |
| poluicao | poluição | 1 |
| populacao | população | 1 |
| popularidade | popularidade | 1 |
| populismo | populismo | 1 |
| portugal | Portugal | 15 |
| poupanca | poupança | 1 |
| povo | povo | 16 |
| pp | PP | 5 |
| pps | PPS | 9 |
| pr | PR | 2 |
| preconceito | preconceito | 2 |
| prefeito | prefeito | 2 |
| preparacao | preparação | 1 |
| presidencia | Presidência | 12 |
| presidencia-da-republica | Presidência da República | 6 |
| presidencialismo | presidencialismo | 10 |
| presidente | presidente | 5 |
| presidiarios | presidiários | 1 |
| presidios | presídios | 1 |
| presos-comuns | presos comuns | 1 |
| presos-politicos | presos políticos | 1 |
| prestigio | prestígio | 1 |
| previas-electoras | prévias electoras | 1 |
| previdencia-social | Previdência Social | 1 |
| pride-parade | Pride Parade | 1 |
| primavera-arabe | Primavera Árabe | 1 |
| primeira-dimensao | primeira dimensão | 1 |
| principe | príncipe | 2 |
| principios | princípios | 1 |
| privacidade | privacidade | 7 |
| privacy | privacy | 4 |
| privatizacao | privatização | 1 |
| processador | processador | 2 |
| processo-criminal | processo criminal | 1 |
| processo-eleitoral | processo eleitoral | 6 |
| processo-penal-eleitoral | Processo Penal Eleitoral | 1 |
| processors | processors | 2 |
| procuradoria-geral-da-republica | Procuradoria Geral da República | 1 |
| producao-legislativa | produção legislativa | 1 |
| produto-interno-bruto | Produto Interno Bruto | 2 |
| prof-matheus | Prof. Matheus | 1 |
| prof-matheus-passos | Prof. Matheus Passos | 3 |
| professor | professor | 1 |
| profmatheuspassos | profmatheuspassos | 4 |
| programa-de-aceleracao-do-crescimento | Programa de Aceleração do Crescimento | 2 |
| programacao | programação | 1 |
| projeto-de-lei | projeto de lei | 1 |
| projeto-de-pesquisa | projeto de pesquisa | 4 |
| proletariado | proletariado | 1 |
| proof-of-stake | proof-of-stake | 21 |
| proof-of-work | proof-of-work | 21 |
| propaganda-eleitoral | propaganda eleitoral | 18 |
| propina | propina | 1 |
| pros | PROS | 1 |
| protecao-de-dados | proteção de dados | 37 |
| protecao-de-dados-na-uniao-europeia | proteção de dados na União Europeia | 22 |
| protecao-de-dados-pessoais | proteção de dados pessoais | 22 |
| protesto-social | protesto social | 2 |
| protestos | protestos | 1 |
| proudhon | Proudhon | 1 |
| prova | prova | 1 |
| prussia | Prússia | 1 |
| psb | PSB | 8 |
| psc | PSC | 7 |
| psd | PSD | 6 |
| psdb | PSDB | 65 |
| psdb-fundacao | PSDB Fundação | 1 |
| psdc | PSDC | 1 |
| psol | PSOL | 7 |
| pt | PT | 88 |
| pt-fundacao | PT Fundação | 1 |
| ptb | PTB | 4 |
| publicacao | publicação | 2 |
| publicacao-academica | publicação acadêmica | 2 |
| publicidade | publicidade | 1 |
| putin | Putin | 5 |
| pv | PV | 16 |
| python | Python | 1 |
| quadrinhos | quadrinhos | 1 |
| qualidade-de-vida | qualidade de vida | 1 |
| qualidade-politica | qualidade política | 1 |
| quirguistao | Quirguistão | 1 |
| quociente-eleitoral | quociente eleitoral | 6 |
| quociente-partidario | quociente partidário | 3 |
| racismo | racismo | 2 |
| rawls | Rawls | 1 |
| receita-federal | Receita Federal | 5 |
| recife | Recife | 1 |
| reconciliacao | reconciliação | 1 |
| reconhecimento | reconhecimento | 1 |
| rede | Rede | 1 |
| rede-globo | Rede Globo | 2 |
| redemocratizacao | redemocratização | 15 |
| redes-sociais | redes sociais | 6 |
| reducao | redução | 1 |
| reducao-da-maioridade-penal | redução da maioridade penal | 0 |
| reeleicao | reeleição | 7 |
| referencias | referências | 3 |
| referencias-bibliograficas | referências bibliográficas | 3 |
| reforma-do-estado | reforma do estado | 12 |
| reforma-economica | reforma econômica | 4 |
| reforma-eleitoral | reforma eleitoral | 5 |
| reforma-politica | reforma política | 18 |
| reforma-tributaria | reforma tributária | 2 |
| regime-militar | regime militar | 6 |
| regras | regras | 1 |
| regras-da-abnt | regras da ABNT | 9 |
| regras-de-procedimento | regras de procedimento | 1 |
| regras-democraticas | regras democráticas | 1 |
| reguffe | Reguffe | 1 |
| regulacao | regulação | 23 |
| regulamentacao | regulamentação | 1 |
| regulamento-geral-de-protecao-de-dados | Regulamento Geral de Proteção de Dados | 27 |
| reino-unido | Reino Unido | 8 |
| relacao-social | relação social | 1 |
| relacoes-internacionais | relações internacionais | 0 |
| religiao | religião | 3 |
| renan-calheiros | Renan Calheiros | 1 |
| renascenca | Renascença | 1 |
| renascentismo | Renascentismo | 1 |
| renascimento | Renascimento | 4 |
| renda | renda | 2 |
| renda-cidada | Renda Cidadã | 1 |
| renuncia | renúncia | 1 |
| repeticao | repetição | 1 |
| representacao | representação | 42 |
| representacao-politica | representação política | 0 |
| representantes | representantes | 1 |
| representatividade | representatividade | 10 |
| republica | república | 9 |
| republica-tcheca | República Tcheca | 1 |
| reserva-do-possivel | reserva do possível | 1 |
| responsabilidade | responsabilidade | 1 |
| resumo | resumo | 1 |
| retorno | retorno | 2 |
| revista-epoca | Revista Época | 1 |
| revista-veja | Revista Veja | 3 |
| revolucao | Revolução | 7 |
| revolucao-americana | Revolução Americana | 1 |
| revolucao-americana-de-1776 | Revolução Americana de 1776 | 2 |
| revolucao-arabe | Revolução Árabe | 1 |
| revolucao-francesa | Revolução Francesa | 5 |
| revolucao-islamica | Revolução Islâmica | 2 |
| revolucao-laranja | Revolução Laranja | 2 |
| revolucao-russa | Revolução Russa | 1 |
| rgpd | RGPD | 37 |
| ricardo-lewandowski | Ricardo Lewandowski | 1 |
| rick-santorum | rick santorum | 1 |
| ricos | ricos | 1 |
| rio | Rio | 4 |
| rio-de-janeiro | Rio de Janeiro | 6 |
| rio20 | Rio+20 | 1 |
| ripple | Ripple | 21 |
| riqueza | riqueza | 1 |
| riscos | riscos | 1 |
| rj | RJ | 2 |
| rmca-consultoria | RMCA Consultoria | 1 |
| rocinha | Rocinha | 2 |
| roger-agnelli | Roger Agnelli | 1 |
| roma | Roma | 2 |
| romenia | Romênia | 1 |
| ron-paul | ron paul | 1 |
| ronaldo | Ronaldo | 1 |
| ronaldo-fonseca | Ronaldo Fonseca | 1 |
| roriz | Roriz | 15 |
| roubo | roubo | 1 |
| rousseau | Rousseau | 6 |
| rousseau-ciencia-politica | Rousseau Ciência Política | 1 |
| rousseau-contrato-social | Rousseau Contrato Social | 1 |
| rousseau-direito | Rousseau direito | 1 |
| rousseau-direito-natural | Rousseau direito natural | 1 |
| rousseau-estado | Rousseau Estado | 1 |
| rousseau-politica | Rousseau política | 1 |
| rousseau-resumo | Rousseau resumo | 1 |
| ruanda | Ruanda | 1 |
| russia | Rússia | 19 |
| sabatina | sabatina | 1 |
| sabedoria | sabedoria | 1 |
| sachsenhausen | Sachsenhausen | 2 |
| saint-exupery | Saint-Exupéry | 1 |
| salario | salário | 1 |
| salario-minimo | salário mínimo | 2 |
| salvatti | Salvatti | 1 |
| sam | SAM | 1 |
| sandel | Sandel | 1 |
| santo-agostinho | Santo Agostinho | 1 |
| sao-paulo | São Paulo | 11 |
| sao-petersburgo | São Petersburgo | 1 |
| sarkozy | Sarkozy | 1 |
| sarney | Sarney | 11 |
| saude | saude | 5 |
| saul-tourinho-leal | Saul Tourinho Leal | 1 |
| secretaria-de-habitacao | Secretaria de Habitação | 1 |
| secularismo | secularismo | 1 |
| seculo-xxi | século XXI | 1 |
| segunda-dimensao | segunda dimensão | 2 |
| segunda-guerra-mundial | Segunda Guerra Mundial | 10 |
| segundo-tratado-sobre-o-governo-civil | Segundo Tratado sobre o Governo Civil | 1 |
| segundo-turno | segundo turno | 1 |
| seguranca | segurança | 24 |
| seguranca-juridica | segurança jurídica | 1 |
| semestre-letivo | semestre letivo | 1 |
| semipresidencialismo | semipresidencialismo | 3 |
| senado | Senado | 1 |
| senado-federal | Senado Federal | 41 |
| senador | senador | 2 |
| senhas | senhas | 1 |
| separacao | separação | 1 |
| separacao-de-poderes | separação de poderes | 6 |
| separatismo | separatismo | 1 |
| separatistas | separatistas | 1 |
| sergio-cabral | Sérgio Cabral | 1 |
| sergio-guerra | Sérgio Guerra | 1 |
| serpro | SERPRO | 2 |
| serra | Serra | 47 |
| siberia | Sibéria | 1 |
| siria | Síria | 1 |
| sistema-capitalista | sistema capitalista | 2 |
| sistema-de-coalizao | sistema de coalizão | 1 |
| sistema-de-ensino | sistema de ensino | 1 |
| sistema-eleitoral | sistema eleitoral | 47 |
| sistema-majoritario | sistema majoritário | 15 |
| sistema-multinivel | sistema multinível | 1 |
| sistema-partidario | sistema partidário | 31 |
| sistema-politico | sistema político | 14 |
| sistema-politico-internacional | sistema político internacional | 1 |
| sistema-proporcional | sistema proporcional | 26 |
| sistemas-de-governo | sistemas de governo | 1 |
| smart-cities | Smart Cities | 1 |
| snapchat | Snapchat | 1 |
| soberania-popular | soberania popular | 1 |
| social-democracia | social-democracia | 4 |
| socialismo | socialismo | 15 |
| sociedade | sociedade | 3 |
| sociedade-brasileira | sociedade brasileira | 1 |
| sociedade-civil | sociedade civil | 6 |
| sociologia | sociologia | 1 |
| sorteio | sorteio | 2 |
| sp | SP | 2 |
| srebrenica | Srebrenica | 1 |
| stalin | Stalin | 3 |
| stalinismo | stalinismo | 1 |
| star-wars | Star Wars | 1 |
| stf | STF | 48 |
| stj | STJ | 9 |
| suecia | Suécia | 2 |
| sufragio | sufrágio | 3 |
| sufragio-eleitoral | sufrágio eleitoral | 7 |
| suica | Suíça | 2 |
| sumario | sumário | 3 |
| sunstein | Sunstein | 1 |
| superior-tribunal-de-justica | Superior Tribunal de Justiça | 9 |
| superior-tribunal-federal | Superior Tribunal Federal | 1 |
| suplentes | suplentes | 3 |
| supremo-tribunal-federal | Supremo Tribunal Federal | 49 |
| sustentabilidade | sustentabilidade | 2 |
| sweden | Sweden | 1 |
| sweden-2 | Sweden | 0 |
| sydney-opera-house | sydney opera house | 1 |
| tapajos | Tapajós | 1 |
| tarefa-fundamental | tarefa fundamental | 1 |
| tatuagem | tatuagem | 1 |
| tcc | TCC | 1 |
| tcu | TCU | 3 |
| technolawpt | technolawpt | 21 |
| tecnologia | tecnologia | 49 |
| tecnologias-alternativas | tecnologias alternativas | 1 |
| temer | Temer | 6 |
| teoria-geral-do-estado | Teoria Geral do Estado | 6 |
| teoria-politica | teoria política | 9 |
| teoria-politica-contemporanea | teoria política contemporânea | 15 |
| terceiro-reich | Terceiro Reich | 1 |
| terremoto | terremoto | 1 |
| terror | terror | 2 |
| terrorismo | terrorismo | 5 |
| terrorismo-eleitoral | terrorismo eleitoral | 2 |
| teste | teste | 0 |
| thatcher | Thatcher | 1 |
| the-economist | The Economist | 2 |
| thomas-hobbes | Thomas Hobbes | 10 |
| thomas-jefferson | Thomas Jefferson | 2 |
| tipos-puros | tipos puros | 1 |
| tirania | tirania | 2 |
| tiririca | Tiririca | 1 |
| titulo | título | 1 |
| tjdf | TJDF | 2 |
| tjdft | TJDFT | 3 |
| tjue | TJUE | 1 |
| tocqueville | Tocqueville | 6 |
| tolerancia | tolerância | 3 |
| toronto | Toronto | 1 |
| tortura | tortura | 1 |
| totalitarismo | totalitarismo | 7 |
| trabalhador | trabalhador | 1 |
| trabalho-de-conclusao-de-curso | trabalho de conclusão de curso | 3 |
| trabalhos-academicos | trabalhos acadêmicos | 7 |
| transnacionais | transnacionais | 1 |
| transparencia | transparência | 2 |
| transparencia-brasil | Transparência Brasil | 1 |
| transporte-publico | transporte público | 1 |
| tratado-de-lisboa | Tratado de Lisboa | 1 |
| tre | TRE | 1 |
| tre-df | TRE-DF | 4 |
| tribunais | tribunais | 1 |
| tribunal-constitucional | Tribunal Constitucional | 1 |
| tribunal-de-contas-da-uniao | Tribunal de Contas da União | 3 |
| tribunal-de-justica | Tribunal de Justiça | 2 |
| tribunal-de-justica-da-uniao-europeia | Tribunal de Justiça da União Europeia | 1 |
| tribunal-de-justica-do-distrito-federal | Tribunal de Justiça do Distrito Federal | 2 |
| tribunal-de-justica-do-distrito-federal-e-territorios | Tribunal de Justiça do Distrito Federal e Territórios | 1 |
| tribunal-europeu-dos-direitos-do-homem | Tribunal Europeu dos Direitos do Homem | 1 |
| tribunal-penal-internacional | Tribunal Penal Internacional | 1 |
| tribunal-regional-eleitoral | Tribunal Regional Eleitoral | 6 |
| tribunal-superior-eleitoral | Tribunal Superior Eleitoral | 24 |
| troika | troika | 1 |
| trotski | Trotski | 1 |
| trump | Trump | 1 |
| tse | TSE | 16 |
| tucanos | tucanos | 3 |
| tunisia | Tunísia | 3 |
| turquia | Turquia | 8 |
| twitter | twitter | 6 |
| tymoshenko | Tymoshenko | 2 |
| ucb | UCB | 1 |
| ucrania | Ucrânia | 10 |
| ue | UE | 4 |
| ufrgs | UFRGS | 1 |
| ukraine | Ukraine | 1 |
| ulysses-guimaraes | Ulysses Guimarães | 1 |
| unb | UnB | 1 |
| underwood | Underwood | 1 |
| uniao-estavel | união estável | 1 |
| uniao-europeia | União Europeia | 37 |
| uniao-sovietica | União Soviética | 15 |
| universidade-catolica-de-brasilia | Universidade Católica de Brasília | 1 |
| universidade-de-brasilia | Universidade de Brasília | 1 |
| universidade-de-lisboa | Universidade de Lisboa | 3 |
| universidade-de-sao-paulo | Universidade de São Paulo | 1 |
| universidade-federal-do-rio-grande-do-sul | Universidade Federal do Rio Grande do Sul | 1 |
| universidade-nova-de-lisboa | Universidade Nova de Lisboa | 3 |
| uranio | urânio | 1 |
| urss | URSS | 13 |
| uruguai | Uruguai | 1 |
| usp | USP | 2 |
| v | V | 1 |
| v-de-vinganca | V de Vingança | 3 |
| vaccarezza | Vaccarezza | 2 |
| vaidade | vaidade | 1 |
| vale | Vale | 3 |
| valores | valores | 1 |
| valores-democraticos | valores democráticos | 3 |
| vanessa-bueno | Vanessa Bueno | 1 |
| vargas | Vargas | 3 |
| varsovia | Varsóvia | 1 |
| veja | Veja | 3 |
| veneza | Veneza | 1 |
| venezuela | Venezuela | 5 |
| vereador | vereador | 1 |
| vergonha | vergonha | 3 |
| versalhes | Versalhes | 1 |
| vestnik | Vestnik | 1 |
| viagem | viagem | 1 |
| viagens | viagens | 1 |
| victor-yuschenko | Victor Yuschenko | 1 |
| video | vídeo | 1 |
| videos | vídeos | 4 |
| viktor-yanukovich | Viktor Yanukovich | 3 |
| violencia | violência | 1 |
| virtu | virtù | 4 |
| virtude | virtude | 2 |
| viver-em-portugal | viver em Portugal | 1 |
| vladimir-putin | Vladimir Putin | 4 |
| vocacao | vocação | 1 |
| voltaire | Voltaire | 1 |
| vontade-da-maioria | vontade da maioria | 1 |
| vontade-do-povo | vontade do povo | 2 |
| vontade-popular | vontade popular | 2 |
| votacoes-pelo-celular | votações pelo celular | 1 |
| voto-anulavel | voto anulável | 6 |
| voto-distrital | voto distrital | 5 |
| voto-distrital-misto | voto distrital misto | 3 |
| voto-em-branco | voto em branco | 9 |
| voto-facultativo | voto facultativo | 7 |
| voto-nulo | voto nulo | 10 |
| voto-obrigatorio | voto obrigatório | 9 |
| votos | votos | 10 |
| vox-populi | Vox Populi | 2 |
| voz-de-deus | voz de Deus | 1 |
| washington | Washington | 5 |
| weber | Weber | 4 |
| whatsapp | whatsapp | 2 |
| xpr | XPR | 14 |
| xrp | XRP | 7 |
| yanukovich | Yanukovich | 3 |
| youtube | Youtube | 10 |
| yulia-tymoshenko | Yulia Tymoshenko | 2 |
| yuri-gagarin | Yuri Gagarin | 1 |
| yuschenko | Yuschenko | 1 |
| zagrebelsky | Zagrebelsky | 1 |
