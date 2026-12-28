import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { checkServer, parseCliArgs } from './conferir-servidor.mjs';

const VALID_CSP = "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; media-src 'none'; connect-src 'self'; script-src 'self' 'wasm-unsafe-eval' 'sha256-abc='; style-src 'self'";

function startMockServer(t, overrides = {}) {
  const canonical = 'https://profmatheus.com';
  const redirects = new Map([
    ['/livros/', '/sobre-o-autor/livros/'],
    ['/cursos/', '/sobre-o-autor/cursos/'],
    ['/inscreva-se/', '/inscreva-se-em-nossa-lista/'],
    ['/termos-de-uso-dos-comentarios/', '/termos-de-uso-do-site/'],
    ['/politica-de-privacidade/', '/aviso-de-privacidade-geral/'],
    ['/tag/rgpd/', '/tag/gdpr/'],
    ['/feed/', '/rss.xml'],
    ['/author/exemplo/', '/sobre-o-autor/'],
  ]);
  const assets = new Map([
    ['/rss.xml', ['application/rss+xml; charset=utf-8', 'no-cache']],
    ['/sitemap.xml', ['application/xml; charset=utf-8', 'no-cache']],
    ['/robots.txt', ['text/plain; charset=utf-8', 'no-cache']],
    ['/pagefind/pagefind-entry.json', ['application/json', 'no-cache']],
    ['/wp-content/uploads/2017/12/termos-condicoes-CMC-V-1.pdf', ['application/pdf', 'public, max-age=86400']],
    ['/wp-content/uploads/2019/12/191119_contract-template-english-Art-26-final-engl.docx', ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'public, max-age=86400']],
    ['/wp-content/uploads/2012/06/2012-1_aula_nazismo-cc3b3pia.pptx', ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'public, max-age=86400']],
  ]);

  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    if (overrides.handler && overrides.handler(req, res, url)) return;

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', overrides.coop ?? 'same-origin');
    res.setHeader('Cross-Origin-Resource-Policy', overrides.corp ?? 'same-origin');
    res.setHeader('Content-Security-Policy', overrides.csp ?? VALID_CSP);

    if (url.pathname === '/' && url.searchParams.has('s')) {
      res.writeHead(301, { Location: canonical + '/buscar/' }).end();
      return;
    }
    if (redirects.has(url.pathname)) {
      res.writeHead(301, { Location: canonical + redirects.get(url.pathname) }).end();
      return;
    }
    if (url.pathname === '/comments/feed/' || url.pathname === '/2017/05/11/os-aparelhos-ideologicos-do-estado-2/feed/') {
      res.writeHead(410).end();
      return;
    }
    if (url.pathname.startsWith('/.')) {
      res.writeHead(overrides.dotfileStatus ?? 404).end();
      return;
    }
    if (assets.has(url.pathname)) {
      const [ct, cc] = assets.get(url.pathname);
      res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': cc }).end();
      return;
    }
    if (['/', '/buscar/', '/aviso-de-privacidade-geral/'].includes(url.pathname)) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }).end('<!doctype html>');
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end('404');
  });

  t.after(() => server.close());
  return server;
}

test('parseCliArgs valida argumentos obrigatórios e --help', () => {
  assert.deepEqual(parseCliArgs(['--help']), { help: true });
  assert.throws(() => parseCliArgs([]), /--url/);
  assert.throws(() => parseCliArgs(['--url', 'https://profmatheus.com', '--timeout', '-1']), /--timeout/);
  const parsed = parseCliArgs(['--url', 'https://profmatheus.com', '--timeout', '5000']);
  assert.equal(parsed.url, 'https://profmatheus.com');
  assert.equal(parsed.timeoutMs, 5000);
});

test('checkServer aprova servidor local com todos os contratos satisfeitos', async t => {
  const server = startMockServer(t);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;

  const report = await checkServer({ url: origin, canonical: 'https://profmatheus.com' });
  assert.equal(report.ok, true, JSON.stringify(report.failed));
  assert.equal(report.failed.length, 0);
  assert.equal(report.total, 24);
});

test('checkServer detecta falhas de cabeçalho, dotfile exposto e MIME incorreto', async t => {
  const server = startMockServer(t, {
    coop: 'unsafe-none',
    dotfileStatus: 200,
    handler: (_req, res, url) => {
      if (url.pathname === '/sitemap.xml') {
        res.writeHead(200, { 'Content-Type': 'application/rss+xml', 'Cache-Control': 'no-cache' }).end();
        return true;
      }
      return false;
    },
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;

  const report = await checkServer({ url: origin, canonical: 'https://profmatheus.com' });
  assert.equal(report.ok, false);
  const names = report.failed.map(f => f.name);
  assert.ok(names.some(n => n.includes('cabeçalhos de segurança em /')));
  assert.ok(names.some(n => n.includes('/.htaccess')));
  assert.ok(names.some(n => n.includes('/sitemap.xml')));
});
