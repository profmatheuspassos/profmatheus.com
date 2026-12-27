import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import domino from '@mixmark-io/domino';
import { SITE_URL, LANGUAGE, siteUrl } from '../src/lib/site.mjs';
import { readCsp, renderHtaccess } from './htaccess.mjs';

const routes = new Map([
  ['/', 'index.html'],
  ['/buscar/', 'buscar/index.html'],
  ['/404.html', '404.html'],
]);

async function checkFile(file) {
  const info = await stat(join('dist', file));
  assert.ok(info.isFile() && info.size > 0, 'Arquivo vazio ou inválido: ' + file);
}

async function checkHtml() {
  const files = await readdir('dist', { recursive: true });
  const hidden = files.filter(file => file.split('/').some(part => part.startsWith('.')));
  assert.deepEqual(hidden, ['.htaccess'], 'Arquivo oculto inesperado no artefato.');
  assert.deepEqual(files.filter(f => f.endsWith('.html')).sort(), [...routes.values()].sort());
  for (const [path, file] of routes) {
    await checkFile(file);
    const doc = domino.createDocument(await readFile(join('dist', file), 'utf8'));
    assert.equal(doc.documentElement.lang, LANGUAGE);
    assert.ok(doc.title && doc.querySelector('main h1'));
    const canonical = doc.querySelectorAll('link[rel=canonical]');
    assert.equal(canonical.length, path === '/404.html' ? 0 : 1);
    if (canonical.length) assert.equal(canonical[0].getAttribute('href'), siteUrl(path));
    assert.equal(!!doc.querySelector('[data-pagefind-body]'), path === '/');
    for (const element of doc.querySelectorAll('[href], [src]')) {
      const value = element.getAttribute('href') ?? element.getAttribute('src');
      const url = new URL(value, siteUrl(path));
      if (element.localName === 'a' && ['http:', 'https:'].includes(url.protocol) &&
          url.origin !== SITE_URL) continue;
      assert.equal(url.origin, SITE_URL, 'Recurso fora da origem permitida.');
      await checkFile(routes.get(url.pathname) ?? url.pathname);
    }
  }
}

async function checkSearch() {
  const base = pathToFileURL(resolve('dist/pagefind') + '/');
  const manifest = JSON.parse(await readFile(new URL('pagefind-entry.json', base), 'utf8'));
  assert.equal(manifest.version, '1.6.0');
  assert.deepEqual(Object.keys(manifest.languages), ['pt-br']);
  const language = manifest.languages['pt-br'];
  assert.equal(language.page_count, 1);
  assert.ok(language.hash && language.wasm);
  await checkFile('pagefind/wasm.' + language.wasm + '.pagefind');
  await checkFile('pagefind/pagefind.js');

  // Exercita a API gerada sem acesso à rede ou a arquivos fora do índice.
  const { createInstance } = await import(new URL('pagefind.js', base).href);
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const url = new URL(input);
    assert.ok(url.href.startsWith(base.href));
    return new Response(await readFile(url));
  };
  let index;
  try {
    index = createInstance({ basePath: base.href, baseUrl: '/', noWorker: true });
    const { results } = await index.search('acervoteste');
    assert.equal(results.length, 1);
    const entry = await results[0].data();
    assert.equal(entry.url, '/');
    assert.equal(entry.meta.title, 'Acervo em preparação');
    assert.match(entry.content, /acervoteste/);
  } finally {
    globalThis.fetch = originalFetch;
    await index?.destroy();
  }
}

await checkHtml();
const htaccess = await readFile('dist/.htaccess', 'utf8');
assert.equal(htaccess, await renderHtaccess('dist'), 'Regras ou hashes divergentes do build.');
const policy = readCsp(htaccess);
assert.match(policy, /script-src 'self' 'wasm-unsafe-eval'/);
assert.match(policy, /connect-src 'self'/);
assert.doesNotMatch(policy, /'unsafe-(?:eval|inline)'/);
assert.match(htaccess, /Strict-Transport-Security "max-age=31536000" "expr=%\{HTTPS\} == 'on'"/);
assert.doesNotMatch(htaccess, /includeSubDomains|preload/i);
await checkSearch();
console.log('3 páginas, links, canonical, CSP, HSTS e 1 documento Pagefind em pt-br conferidos.');
