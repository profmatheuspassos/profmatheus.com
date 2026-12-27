import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import domino from '@mixmark-io/domino';
import { ARCHIVE_NOTICE, SITE_URL, LANGUAGE, siteUrl } from '../src/lib/site.mjs';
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

async function checkHtml(policy) {
  const files = await readdir('dist', { recursive: true });
  const hidden = files.filter(file => file.split('/').some(part => part.startsWith('.')));
  assert.deepEqual(hidden, ['.htaccess'], 'Arquivo oculto inesperado no artefato.');
  assert.deepEqual(files.filter(f => f.endsWith('.html')).sort(), [...routes.values()].sort());
  const fonts = files.filter(f => f.endsWith('.woff2')).sort();
  assert.equal(fonts.length, 2);
  assert.match(fonts[0], /^_astro\/inter-latin-ext-wght-normal\.[\w-]+\.woff2$/);
  assert.match(fonts[1], /^_astro\/inter-latin-wght-normal\.[\w-]+\.woff2$/);
  for (const font of fonts) await checkFile(font);
  const scripts = policy.split('; ').find(d => d.startsWith('script-src ')).split(' ');
  for (const [path, file] of routes) {
    await checkFile(file);
    const html = await readFile(join('dist', file), 'utf8');
    assert.doesNotMatch(html, /acervoteste|página temporária|pagefind-ui/i);
    const doc = domino.createDocument(html);
    assert.equal(doc.querySelectorAll('main').length, 1);
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(doc.querySelectorAll('header nav a').length, 2);
    assert.equal(doc.querySelectorAll('header button#tema[hidden]').length, 1);
    assert.equal(doc.querySelectorAll('footer').length, 1);
    assert.equal(doc.querySelectorAll('[style]').length, 0);
    assert.equal(doc.querySelectorAll('[data-aviso]').length, ARCHIVE_NOTICE ? 1 : 0);
    if (ARCHIVE_NOTICE) assert.equal(doc.querySelector('footer [data-aviso]').textContent, ARCHIVE_NOTICE);
    for (const node of doc.querySelectorAll('*')) {
      for (const attr of node.attributes) assert.doesNotMatch(attr.name, /^on/i);
    }
    const init = doc.querySelectorAll('head script[data-iniciar-tema]');
    assert.equal(init.length, 1);
    assert.equal(doc.head.children[1], init[0]);
    assert.deepEqual([...init[0].attributes].map(a => a.name), ['data-iniciar-tema']);
    const hash = createHash('sha256').update(init[0].textContent).digest('base64');
    assert.ok(scripts.includes("'sha256-" + hash + "'"));
    const preload = doc.querySelectorAll('link[rel=preload][as=font][crossorigin]');
    assert.equal(preload.length, 1);
    assert.equal(preload[0].getAttribute('href'), '/' + fonts[1]);
    const sheet = doc.querySelector('link[rel=stylesheet]').getAttribute('href');
    const css = await readFile(join('dist', sheet), 'utf8');
    for (const font of fonts) assert.ok(css.includes('/' + font));
    assert.doesNotMatch(css, /url\(['"]?(?:data:|https?:|\/\/)/i);
    if (path === '/404.html') assert.ok(doc.querySelector('meta[name=robots][content=noindex]'));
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
      if (url.hash) {
        const dest = url.pathname === path ? doc :
          domino.createDocument(await readFile(join('dist', routes.get(url.pathname)), 'utf8'));
        assert.ok(dest.getElementById(decodeURIComponent(url.hash.slice(1))), value);
      }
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
    const { results } = await index.search('publicações');
    assert.equal(results.length, 1);
    const entry = await results[0].data();
    assert.equal(entry.url, '/');
    assert.equal(entry.meta.title, 'Acervo de textos e publicações');
    assert.match(entry.content, /publicações/);
  } finally {
    globalThis.fetch = originalFetch;
    await index?.destroy();
  }
}

const htaccess = await readFile('dist/.htaccess', 'utf8');
assert.equal(htaccess, await renderHtaccess('dist'), 'Regras ou hashes divergentes do build.');
const policy = readCsp(htaccess);
assert.match(policy, /script-src 'self' 'wasm-unsafe-eval'/);
for (const directive of ["connect-src 'self'", "font-src 'self'", "form-action 'none'"]) {
  assert.ok(policy.split('; ').includes(directive));
}
assert.match(policy, /style-src 'self'(?: 'sha256-[a-zA-Z0-9+/=]+')*(?:;|$)/);
assert.doesNotMatch(policy, /'unsafe-(?:eval|inline)'/);
assert.match(htaccess, /Strict-Transport-Security "max-age=31536000" "expr=%\{HTTPS\} == 'on'"/);
assert.doesNotMatch(htaccess, /includeSubDomains|preload/i);
await checkHtml(policy);
await checkSearch();
console.log('3 páginas, links, canonical, tema, 2 WOFF2, CSP, HSTS e 1 documento Pagefind em pt-br conferidos.');
