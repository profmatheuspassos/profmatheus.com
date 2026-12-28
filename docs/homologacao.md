# Roteiro de Homologação e Critérios *Go/No-Go* (Sessão 8)

Este documento define o checklist executável de pré-produção, a verificação automatizada de servidor e o plano de reversão para a virada do `profmatheus.com` (Sessão 8).

> **Status (2026-12-28):** a virada da Sessão 8 foi concluída e validada em produção (`26/26` verificações aprovadas via `.github/workflows/conferir-servidor.yml`), com disparo automático ativado em `.github/workflows/publicar.yml` (`S8-1B`). Este documento permanece como roteiro de referência operacional e plano de reversão (*rollback*).

---

## 1. Pré-requisitos de CI e repositório (GitHub)

- [ ] **CI verde na `main`:** confirmar execução real de `.github/workflows/ci.yml` no GitHub Actions (`ubuntu-24.04`), validando:
  - `npm ci`, `npm test`, `rm -rf -- dist && npm run build`;
  - `npm exec -- playwright install --with-deps chromium` e `npm run test:browser` **sem `CHROMIUM_PATH`** (Chromium gerenciado pelo Playwright).
- [ ] **Proteção da branch `main`:** exigir PR aprovado e status check `build` (CI) antes do merge; impedir force-push e exclusão.
- [ ] **Permissões mínimas:** confirmar que apenas o job `publicar` de `.github/workflows/publicar.yml` recebe `contents: write` e que todas as Actions estão pinadas por SHA completo.
- [ ] **Auditoria npm (`S1.5-A`):** confirmar que `npm audit --audit-level=high` mantém `0` críticos e apenas os `9` GHSAs inativos da árvore `svgo@4.1.0` (`experimental.svgOptimizer` desativado).

---

## 2. Backup restaurável do WordPress atual (antes da virada)

Antes de alterar DNS, apontamento de diretório ou branch de deploy na Hostinger:

- [ ] Gerar e baixar **backup completo dos arquivos** do WordPress atual (`public_html/`, incluindo `wp-config.php`, `.htaccess` legado e `wp-content/`).
- [ ] Gerar e baixar **dump completo do banco de dados MySQL** do WordPress atual.
- [ ] Conferir integridade dos arquivos baixados (descompactação local de teste e verificação de tabelas do dump SQL) e guardar cópia fora do servidor.
- [ ] Registrar no painel da Hostinger o diretório de destino exato do domínio `profmatheus.com` e o método atual de publicação.

---

## 3. Publicação controlada na branch `publicacao` e entrega na Hostinger

- [ ] Disparar manualmente `.github/workflows/publicar.yml` (`workflow_dispatch`) exclusivamente na `main`.
- [ ] Confirmar no GitHub que a branch `publicacao` foi criada/atualizada contendo na raiz:
  - `.htaccess` (não vazio);
  - `index.html`, `404.html`, `rss.xml`, `sitemap.xml`, `robots.txt`;
  - diretórios `_astro/`, `midia/`, `pagefind/`, `wp-content/uploads/`.
- [ ] Vincular a hospedagem (ambiente de homologação/staging ou diretório de destino na Hostinger) à branch `publicacao`.
- [ ] **Verificação crítica da Hostinger:** confirmar no gerenciador de arquivos / SSH da Hostinger que o arquivo oculto **`.htaccess`** foi efetivamente transferido pelo deploy Git (alguns fluxos ignoram dotfiles se mal configurados).
- [ ] Confirmar que a **CDN da Hostinger** está desativada (em conformidade com o [Aviso de Privacidade](/aviso-de-privacidade-geral/)).

---

## 4. Verificação de DNS e TLS (dois hosts)

Confirmar para ambos os hosts (`profmatheus.com` e `www.profmatheus.com`):

- [ ] Registros DNS (`A`/`AAAA`/`CNAME`) apontam para a hospedagem correta.
- [ ] Certificado TLS válido e sem alertas de cadeia para **`https://profmatheus.com`** e **`https://www.profmatheus.com`**.
- [ ] Redirecionamentos canônicos em **salto único (`301`)**:
  - `http://profmatheus.com/...` → `https://profmatheus.com/...`
  - `http://www.profmatheus.com/...` → `https://profmatheus.com/...`
  - `https://www.profmatheus.com/...` → `https://profmatheus.com/...`

---

## 5. Validação automatizada do servidor (`check:server`)

Executar o script somente leitura contra a URL de homologação (e repetir contra produção imediatamente após a virada):

```bash
npm run check:server -- \
  --url https://profmatheus.com \
  --http http://profmatheus.com \
  --www https://www.profmatheus.com
```

> **Alternativa via GitHub Actions:** caso o ambiente local ou em nuvem não tenha acesso externo de rede/DNS a `profmatheus.com`, a mesma bateria pode ser disparada manualmente pelo workflow [`.github/workflows/conferir-servidor.yml`](../.github/workflows/conferir-servidor.yml) (`workflow_dispatch`, somente leitura).

O script valida automaticamente `26` verificações (ou `24` sem `--http`/`--www`):
- `200 OK` + cabeçalhos de segurança (`HSTS` só em HTTPS sem `includeSubDomains`/`preload`, `CSP` sem `'unsafe-inline'`/`'unsafe-eval'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`) em `/`, `/buscar/` e `/aviso-de-privacidade-geral/`.
- `301` em salto único para `/livros/`, `/cursos/`, `/inscreva-se/`, `/termos-de-uso-dos-comentarios/`, `/politica-de-privacidade/`, `/tag/rgpd/`, `/feed/`, `/author/exemplo/`, `/?s=lgpd`, HTTP e `www`.
- `410 Gone` em `/comments/feed/` e `/2017/05/11/os-aparelhos-ideologicos-do-estado-2/feed/`.
- `404` em rota inexistente e bloqueio (`404`/`403`) em `/.htaccess` e `/.git/config`.
- `Content-Type` e `Cache-Control` em `/rss.xml`, `/sitemap.xml`, `/robots.txt`, `/pagefind/pagefind-entry.json`, `.pdf`, `.docx` e `.pptx`.

---

## 6. Checklist manual em navegador real

- [ ] Abrir `/` em janela anônima (desktop e celular): conferir visual claro/escuro, alternador de tema, menu mobile sem JS, aviso do rodapé (`Acervo de textos e publicações — mantido para consulta`) e link **Privacidade** (`/aviso-de-privacidade-geral/`).
- [ ] Conferir DevTools → **Network** e **Console**: `0` erros JS, `0` violações de CSP, `0` requisições para domínios externos.
- [ ] Testar `/buscar/` pesquisando `"indigestão"`, `"criptomoedas"` e um termo inexistente; confirmar na aba Network que nenhum termo pesquisado aparece na URL ou em requisições HTTP.
- [ ] Abrir um PDF, o `.docx` e o `.pptx` em `/wp-content/uploads/...` e confirmar download/abertura normal sob `CORP: same-origin`.
- [ ] Abrir `/rss.xml` em leitor de RSS (ou conferir XML bem formado no navegador) e `/sitemap.xml`.

---

## 7. Critério objetivo *Go / No-Go*

**GO (autorizar virada):**
- 100% dos itens das Seções 1 a 6 aprovados;
- `npm run check:server` retornando código `0` (`100%` `[OK]`);
- Backup restaurável do WordPress validado e armazenado fora do servidor.

**NO-GO (bloquear virada até correção):**
- Qualquer falha em `npm run check:server` (especialmente `.htaccess` ausente/ignorado, `CSP` ou `HSTS` ausente, dotfile respondendo `200`, ou `301` em loop/salto duplo);
- Certificado TLS inválido em `profmatheus.com` ou `www.profmatheus.com`;
- Erro de carregamento na busca local (`/buscar/`) ou em mídias/documentos.

---

## 8. Plano de reversão (*rollback*)

Caso qualquer anomalia crítica apareça após a virada:

1. **Se o problema for apenas em uma regra do site estático:** reverter o commit na `main` (`git revert <sha>`) e disparar novamente `.github/workflows/publicar.yml` (a branch `publicacao` volta ao estado anterior em minutos, sem perda de dados).
2. **Se for necessário retornar integralmente ao WordPress anterior:**
   - Desvincular o deploy Git da branch `publicacao` no painel da Hostinger;
   - Restaurar o backup dos arquivos (`public_html/` + `.htaccess` legado) e o dump MySQL guardados na Seção 2;
   - Validar o carregamento de `/` e de um post histórico do WordPress;
   - Observação: como o HSTS é configurado com `max-age=31536000` (sem `includeSubDomains` nem `preload`), o retorno ao WordPress deve manter HTTPS válido em `profmatheus.com`.
