import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { readCsp } from './htaccess.mjs';
import { pilot } from './piloto.mjs';

const root = resolve('dist');
const csp = readCsp(await readFile('dist/.htaccess', 'utf8'));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
};
const terms = ['publicações', 'zzzinexistentexyz', 'indigestão', 'criptomoedas', 'metodologia'];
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
  async function newPage(options = {}) {
    const context = await browser.newContext({ serviceWorkers: 'block', ...options });
    await context.exposeFunction('reportCsp', directive => failures.push('CSP: ' + directive));
    await context.addInitScript(() => {
      // Guardar o primeiro quadro com corpo e folha de estilos disponíveis.
      function firstFrame() {
        if (!document.body || !document.styleSheets.length) return requestAnimationFrame(firstFrame);
        const root = document.documentElement;
        window.firstTheme = [root.dataset.theme, getComputedStyle(root).backgroundColor];
      }
      requestAnimationFrame(firstFrame);
      document.addEventListener('securitypolicyviolation', event => {
        Reflect.get(window, 'reportCsp')(event.violatedDirective);
      });
    });
    await context.route('**/*', async route => {
      const req = route.request();
      const url = new URL(req.url());
      inspect([decodeURIComponent(url.href), req.headers(), req.postData()]);
      // Pagefind revalida o manifesto com um timestamp, sem enviar a consulta.
      const revalidation = url.pathname === '/pagefind/pagefind-entry.json' && /^\?ts=\d+$/.test(url.search);
      if (url.pathname.includes('pagefind-ui')) failures.push('Pagefind UI inesperado.');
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
      else failures.push('HTTP ' + response.status() + ' em ' + new URL(response.url()).pathname);
    });
    return page;
  }

  const page = await newPage();
  const theme = page.getByRole('button', { name: 'Tema escuro' });
  const paths = ['/', '/buscar/', '/404.html', ...Array.from(pilot.values(), entry => entry.path)];
  const colors = { light: 'rgb(255, 255, 255)', dark: 'rgb(15, 17, 20)' };
  const captures = process.argv.includes('--capturas') ?
    await mkdtemp(resolve(tmpdir(), 'acervo-telas-')) : null;
  if (captures) console.log('Capturas em', captures);

  async function checkTheme(expected, target = page) {
    await target.waitForFunction(dark =>
      document.querySelector('#tema').getAttribute('aria-pressed') === String(dark) &&
      !document.querySelector('#tema').hidden, expected === 'dark');
    const color = await target.locator('html').evaluate(el => getComputedStyle(el).backgroundColor);
    assert.equal(color, colors[expected]);
    assert.equal(await target.locator('[style]').count(), 0);
  }

  async function visit(path, expected, manual = false, target = page) {
    const response = await target.goto(origin + path);
    assert.equal(response.status(), 200);
    assert.equal(response.headers()['content-security-policy'], csp);
    await target.waitForFunction(() => window.firstTheme);
    assert.deepEqual(await target.evaluate(() => window.firstTheme),
      [manual ? expected : undefined, colors[expected]], 'Primeiro quadro em ' + path);
    await checkTheme(expected, target);
  }

  async function tabTo(locator) {
    await page.keyboard.press('Tab');
    assert.ok(await locator.evaluate(el => el === document.activeElement &&
      getComputedStyle(el).outlineStyle !== 'none'));
  }

  // Uma navegação isolada para distinguir preload, cache e subconjunto sob demanda.
  const fonts = [];
  const countFont = req => {
    if (req.resourceType() === 'font') fonts.push(new URL(req.url()).pathname);
  };
  page.on('request', countFont);
  await visit('/', 'light');
  const latin = await page.locator('link[as=font]').getAttribute('href');
  for (const sample of ['publicações', 'Ł']) {
    assert.ok(await page.evaluate(async text => {
      const loaded = await document.fonts.load('650 18px "Inter Variable"', text);
      return loaded.length > 0 && loaded.every(face => face.status === 'loaded');
    }, sample));
  }
  page.off('request', countFont);
  assert.equal(fonts.length, 2);
  assert.equal(fonts.filter(url => url === latin).length, 1);
  assert.ok(fonts.some(url => url.startsWith('/_astro/inter-latin-ext-')));
  await tabTo(page.locator('.pular'));
  await page.keyboard.press('Enter');
  assert.ok(await page.locator('main').evaluate(el => el === document.activeElement));
  await page.emulateMedia({ colorScheme: 'dark' });
  await checkTheme('dark');
  await theme.focus();
  await page.keyboard.press('Space');
  await checkTheme('light');
  assert.equal(await page.evaluate(() => localStorage.getItem('tema')), 'light');
  await page.reload();
  await page.waitForFunction(() => window.firstTheme);
  assert.deepEqual(await page.evaluate(() => window.firstTheme), ['light', colors.light]);
  for (const path of paths) await visit(path, 'light', true);
  await theme.click();
  await page.emulateMedia({ colorScheme: 'light' });
  assert.equal(await page.evaluate(() => localStorage.getItem('tema')), 'dark');
  for (const path of paths) await visit(path, 'dark', true);
  await page.evaluate(() => localStorage.setItem('tema', 'inválido'));
  await visit('/', 'light');
  await page.evaluate(() => localStorage.removeItem('tema'));

  for (const [id, host] of [[177581, 'docs.google.com/forms/'], [2644, 'pensarpoliticamente.files.wordpress.com/'],
    [183315, 'profmatheus.com/wp-content/uploads/']]) {
    await visit(pilot.get(id).path, 'light');
    assert.equal(await page.locator('.prose img, .prose iframe, .prose form, .prose script').count(), 0);
    assert.equal(await page.locator('.prose a[href*="' + host + '"]').count(), 1);
    assert.ok(await page.locator('figure figcaption').isVisible());
  }

  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const path of paths) {
      await visit(path, colorScheme);
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 850 });
        await page.evaluate(() => document.fonts.ready);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
          'Rolagem horizontal em ' + path + ' a ' + width);
        if (captures) {
          const name = [colorScheme, paths.indexOf(path), width].join('-');
          await page.screenshot({ path: resolve(captures, name + '.png'), fullPage: true });
        }
      }
      await page.emulateMedia({ media: 'print' });
      assert.equal(await theme.isVisible(), false);
      assert.equal(await page.locator('html').evaluate(el => getComputedStyle(el).backgroundColor), colors.light);
      assert.ok(await page.locator('h1').isVisible());
      await page.emulateMedia({ media: 'screen' });
    }
  }

  const blocked = await newPage({ colorScheme: 'dark' });
  await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('Indisponível', 'SecurityError'); },
  }));
  await visit('/', 'dark', false, blocked);
  await blocked.locator('#tema').click();
  await checkTheme('light', blocked);
  await blocked.context().close();

  const noJs = await newPage({ javaScriptEnabled: false, colorScheme: 'dark' });
  await noJs.goto(origin + '/buscar/');
  assert.equal(await noJs.locator('#tema').isVisible(), false);
  assert.equal(await noJs.locator('form').isVisible(), false);
  const notice = noJs.locator('noscript');
  assert.ok(await notice.isVisible());
  assert.equal(await notice.innerText(), 'Ative o JavaScript para pesquisar.');
  assert.equal(await noJs.locator('html').evaluate(el => getComputedStyle(el).backgroundColor), colors.dark);
  await noJs.context().close();

  async function search(term, message, colorScheme) {
    await page.emulateMedia({ colorScheme });
    await visit('/buscar/', colorScheme);
    await tabTo(page.locator('.pular'));
    await tabTo(page.getByRole('link', { name: 'Início', exact: true }));
    await tabTo(page.getByRole('navigation').getByRole('link', { name: 'Buscar' }));
    await tabTo(theme);
    await tabTo(page.getByRole('searchbox'));
    await page.keyboard.type(term);
    await page.keyboard.press('Enter');
    const status = page.getByRole('status');
    await status.filter({ hasText: message }).waitFor();
    assert.equal(await status.innerText(), message);
    assert.equal(page.url(), origin + '/buscar/');
  }

  await search(terms[0], '1 resultado.', 'dark');
  const result = page.getByRole('list', { name: 'Resultados' }).getByRole('link');
  assert.equal(await result.count(), 1);
  assert.equal(await result.innerText(), 'Acervo de textos e publicações');
  assert.ok(loaded.has('/pagefind/pagefind.js'));
  assert.ok(loaded.has('/pagefind/wasm.pt-br.pagefind'));
  await tabTo(page.getByRole('button', { name: 'Buscar', exact: true }));
  await tabTo(result);
  await page.keyboard.press('Enter');
  await page.waitForURL(origin + '/');
  await page.getByRole('heading', { name: 'Acervo de textos e publicações' }).waitFor();

  await search(terms[0], '1 resultado.', 'light');
  assert.equal(await result.count(), 1);
  for (const [term, id] of [[terms[2], 180665], [terms[3], 177261]]) {
    await search(term, '1 resultado.', 'dark');
    assert.equal(await result.innerText(), pilot.get(id).title);
    assert.equal(new URL(await result.getAttribute('href'), origin).pathname, pilot.get(id).path);
    await tabTo(page.getByRole('button', { name: 'Buscar', exact: true }));
    await tabTo(result);
    await page.keyboard.press('Enter');
    await page.waitForURL(origin + pilot.get(id).path);
    assert.equal(await page.locator('h1').innerText(), pilot.get(id).title);
  }
  await search(terms[4], '3 resultados.', 'light');
  assert.equal(await result.count(), 3);
  await search(terms[1], 'Nenhum resultado.', 'light');
  assert.equal(await result.count(), 0);
  await search(terms[1], 'Nenhum resultado.', 'dark');
  assert.equal(await result.count(), 0);
  await page.waitForLoadState('networkidle');
  assert.deepEqual(failures, []);
  console.log('17 páginas × 2 temas × 5 larguras, impressão e teclado. Primeiro quadro e persistência conferidos.');
  console.log('Armazenamento indisponível, preferência inválida, sem JS e 2 fontes sem duplicação verificados.');
  console.log('Chromium %s com JS e WASM, 0, 1 e 3 resultados, raiz, post e página filha verificados.', browser.version());
  console.log('Nenhuma violação de CSP, requisição externa ou termo transmitido.');
} finally {
  try {
    await browser?.close();
  } finally {
    server.closeAllConnections();
    if (server.listening) await new Promise(resolve => server.close(resolve));
  }
}
