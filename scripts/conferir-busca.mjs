import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { readCsp } from './htaccess.mjs';

const root = resolve('dist');
const csp = readCsp(await readFile('dist/.htaccess', 'utf8'));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
};
const terms = ['acervoteste', 'zzzinexistentexyz'];
const failures = [];
const loaded = new Set();

function inspect(data) {
  const text = JSON.stringify(data).toLowerCase();
  if (terms.some(term => text.includes(term))) failures.push('Termo enviado por HTTP.');
}

const server = createServer(async (req, res) => {
  inspect([req.url, req.headers]);
  res.setHeader('Content-Security-Policy', csp);
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + path, path.endsWith('/') ? 'index.html' : '');
    if (!file.startsWith(root + sep) || path.includes('/.')) throw new Error();
    const data = await readFile(file);
    res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
    res.end(data);
  } catch {
    res.writeHead(404).end();
  }
});

let browser;
try {
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = 'http://127.0.0.1:' + server.address().port;
  const executablePath = process.env.CHROMIUM_PATH;
  if (executablePath) assert.ok(existsSync(executablePath), 'Chromium local ausente.');
  browser = await chromium.launch({ executablePath });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.exposeFunction('reportCsp', directive => failures.push('CSP: ' + directive));
  await context.addInitScript(() => {
    // Função instalada por context.exposeFunction em cada página.
    const report = Reflect.get(window, 'reportCsp');
    document.addEventListener('securitypolicyviolation', event => {
      report(event.violatedDirective);
    });
  });
  await context.route('**/*', async route => {
    const req = route.request();
    const url = new URL(req.url());
    inspect([decodeURIComponent(url.href), req.headers(), req.postData()]);
    // Pagefind revalida o manifesto com um timestamp, sem enviar a consulta.
    const revalidation = url.pathname === '/pagefind/pagefind-entry.json' && /^\?ts=\d+$/.test(url.search);
    if (url.origin !== origin || req.method() !== 'GET' || (url.search && !revalidation)) {
      failures.push('Requisição fora da origem ou com parâmetros inesperados.');
      return route.abort();
    }
    await route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => failures.push(error.message));
  page.on('worker', () => failures.push('Worker inesperado.'));
  page.on('response', response => {
    if (response.ok()) loaded.add(new URL(response.url()).pathname);
  });

  async function search(term, message) {
    const response = await page.goto(origin + '/buscar/');
    assert.equal(response.status(), 200);
    assert.equal(response.headers()['content-security-policy'], csp);
    await page.getByRole('searchbox').waitFor();
    await page.keyboard.press('Tab');
    assert.ok(await page.getByRole('searchbox').evaluate(el => el === document.activeElement));
    await page.keyboard.type(term);
    await page.keyboard.press('Enter');
    const status = page.getByRole('status');
    await status.filter({ hasText: message }).waitFor();
    assert.equal(await status.innerText(), message);
    assert.equal(page.url(), origin + '/buscar/');
  }

  await search(terms[0], '1 resultado.');
  const result = page.getByRole('list').getByRole('link');
  assert.equal(await result.count(), 1);
  assert.equal(await result.innerText(), 'Acervo em preparação');
  assert.ok(loaded.has('/pagefind/pagefind.js'));
  assert.ok(loaded.has('/pagefind/wasm.pt-br.pagefind'));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  assert.ok(await result.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Enter');
  await page.waitForURL(origin + '/');
  await page.getByRole('heading', { name: 'Acervo em preparação' }).waitFor();

  await search(terms[1], 'Nenhum resultado.');
  assert.equal(await result.count(), 0);
  await page.waitForLoadState('networkidle');
  assert.deepEqual(failures, []);
  console.log('Chromium %s: JS e WASM, 1 e 0 resultados, teclado e retorno à raiz verificados.', browser.version());
  console.log('Nenhuma violação de CSP, requisição externa ou termo transmitido.');
} finally {
  try {
    await browser?.close();
  } finally {
    server.closeAllConnections();
    if (server.listening) await new Promise(resolve => server.close(resolve));
  }
}
