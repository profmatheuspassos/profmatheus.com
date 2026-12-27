# profmatheus.com

Acervo estático em português do Brasil para preservar textos, páginas, datas originais e caminhos históricos, com possibilidade de novas publicações em Markdown.

## Estado da migração

A Sessão 1.5 atualiza a base técnica e mantém a validação automatizada. A saída tem uma página inicial técnica temporária, a busca em `/buscar/` e uma página de erro em `/404.html`. As coleções estão vazias. O mapa descreve 779 posts e 31 páginas que serão migrados em etapas posteriores.

A raiz fica reservada à página 177212. Os posts usarão `/AAAA/MM/DD/slug/` com a data local original. As páginas poderão ter vários segmentos e manterão a barra final. Links históricos podem apontar a outros sites. Não há servidor de aplicação, comentários ou execução de plugins do WordPress.

## Requisitos e instalação

Use Node.js 22.23.4 ou superior e npm 9.6.5 ou superior. A CI usa a série 22 LTS. O projeto usa Astro 7.5.3, TypeScript 5.9.3 em modo estrito, Vite 8.4.6, Tailwind CSS 4.3.5, Pagefind 1.6.0 e Playwright 1.56.1. As coleções usam Zod 4 via `astro/zod`. O lockfile fixa a árvore de dependências.

```sh
npm ci
npm exec -- playwright install chromium
```

Em Linux, se faltarem bibliotecas do navegador, use `npm exec -- playwright install --with-deps chromium` em ambiente que permita a instalação. Para usar um Chromium disponível, informe seu caminho ao executar o teste, por exemplo `CHROMIUM_PATH=/usr/bin/chromium npm run test:browser`.

Consulte os [alertas da auditoria de dependências](docs/pendencias.md#segurança-e-operação) antes de processar material externo ou publicar o site.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| `astro.config.mjs`, `tsconfig.json` | Saída estática, domínio, barra final, Tailwind e TypeScript |
| `src/content.config.ts`, `src/content/` | Schemas e diretórios de posts e páginas |
| `src/lib/` | Origem do site, regras para links, datas e caminhos |
| `src/layouts/`, `src/pages/`, `src/styles/` | Estrutura HTML, páginas técnicas e infraestrutura CSS |
| `scripts/` | Build, segurança, validação e testes |
| `.github/workflows/` | CI e publicação manual |
| `docs/` | Decisões, inventário, mapa, governança e histórico |
| `dist/` | Saída gerada localmente, ignorada no Git da branch de desenvolvimento |

## Comandos

| Comando | O que executa |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento do Astro |
| `npm run check` | Checagem de tipos e arquivos Astro |
| `npm test` | Testes Node de rotas, Markdown, segurança e workflows |
| `npm run build` | Checagem, compilação, indexação, geração do .htaccess e conferência da saída, nessa ordem |
| `npm run build:astro` | Compilação estática em `dist/` |
| `npm run build:search` | Indexação da saída pelo Pagefind |
| `npm run build:htaccess` | Geração de `dist/.htaccess` a partir do HTML compilado |
| `npm run check:build` | Conferência do build completo, inclusive uma consulta ao índice |
| `npm run test:browser` | Teste do build em Chromium com a CSP gerada |
| `npm run preview` | Prévia local do build estático |

Para validar uma alteração a partir de uma instalação limpa, execute na raiz do repositório, com o navegador disponível:

```sh
npm ci
npm test
rm -rf -- dist .astro
npm run build
npm run test:browser
npm run preview
```

Abra o endereço indicado pelo Astro. Encerre a prévia com Ctrl+C. Os avisos do carregador de coleções vazias são esperados nesta etapa.

## Markdown e HTML embutido

A integração local em `src/lib/markdown.mjs` registra um visitante HAST no Sätteri, o processador padrão do Astro 7. Por padrão, o Sätteri preserva o HTML bruto em nós opacos. Com `features.rawHtml: true`, ele interpreta as tags antes da visita, normaliza atributos e pode alterar a serialização. O visitante aplica a mesma regra às imagens de Markdown e às tags `<img>` do WordPress.

Imagens da própria origem permanecem no documento. Uma imagem HTTP ou HTTPS externa vira um link com o texto alternativo. Dentro de um link existente, somente o texto substitui a imagem externa e o destino original é preservado. Fontes inválidas ou de outros protocolos viram texto. Ainda é necessário sanitizar o HTML externo antes da importação.

## Busca local e privacidade

Use a prévia após o build. O servidor de desenvolvimento não gera o índice. Pesquise por `acervoteste` para encontrar a página inicial. O Pagefind carrega JavaScript, WebAssembly e partes do índice da própria origem e pesquisa no navegador com `noWorker: true`. A página de busca e a página de erro ficam fora do índice.

O teste de navegador usa um servidor temporário de loopback, aplica a CSP de `dist/.htaccess` e verifica teclado, navegação, consultas com e sem resultados e ausência de termos nas requisições HTTP.

## Segurança e hospedagem

O upgrade eliminou o alerta crítico de AVIF. A auditoria ainda retorna código 1 por nove avisos transitivos na árvore do SVGO. Mantenha `experimental.svgOptimizer` desativado e confira a [exceção e os critérios de revisão](docs/pendencias.md#segurança-e-operação). A publicação em produção continua vedada.

O domínio canônico é `https://profmatheus.com`. O servidor deverá encaminhar HTTP e o host com www em um único 301, preservando caminho e consulta. A política HSTS vale por um ano exclusivamente em HTTPS e apenas para o host atendido.

A CSP restringe os recursos à origem aprovada, autoriza WebAssembly por `'wasm-unsafe-eval'` e usa hashes SHA-256 para blocos internos de script e estilo quando presentes. Alterações no HTML exigem novo build. A prévia do Astro não interpreta as regras Apache. A validação de TLS, redirecionamentos e cabeçalhos reais depende da homologação.

## Integração contínua e publicação

A CI valida PRs destinados à `main` e pushes nessa branch com Node 22, instalação pelo lockfile, testes, build limpo e Chromium. O job de validação tem acesso de leitura.

A publicação exige disparo manual na `main`. O workflow repete as verificações e transfere apenas `dist/`, incluindo `.htaccess`. O job de publicação confere o artefato, sincroniza a branch `publicacao` e grava um commit apenas se houver diferenças. Não edite os artefatos publicados à mão.

Não dispare a publicação durante a preparação do acervo. A integração da Hostinger e o gatilho automático por push na `main` dependem da virada aprovada na Sessão 8.

## Próximas etapas e documentação

A Sessão 2 tratará da identidade visual e do aviso opcional exclusivo do rodapé. A Sessão 3 começará pelo piloto privado de importação após as decisões editoriais e de privacidade. Mídias, navegação, rotas, feeds, homologação, publicação e limpeza terão etapas próprias.

- [Como trabalhamos](docs/como-trabalhamos.md)
- [Arquitetura e design](docs/arquitetura-e-design.md)
- [Inventário do WordPress](docs/inventario-wordpress.md)
- [Mapa de URLs](docs/mapa-urls.md)
- [Plano de migração](docs/plano-migracao.md)
- [Pendências e decisões vigentes](docs/pendencias.md)
- [Histórico](docs/historico.md)
