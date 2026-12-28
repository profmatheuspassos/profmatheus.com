import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { readCsp } from './htaccess.mjs';
import { archive, catalog } from './piloto.mjs';
import { ARCHIVE_NOTICE } from '../src/lib/site.mjs';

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
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};
const terms = ['publicações', '"zzzinexistentexyz"', 'indigestão', 'criptomoedas', 'metodologia'];
const missingPath = catalog.get(182131).path;
const manifest = JSON.parse(await readFile(resolve(root, 'pagefind/pagefind-entry.json'), 'utf8'));
assert.equal(manifest.languages['pt-br'].page_count, 796);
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
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(await readFile(resolve(root, '404.html')));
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
      else if (response.status() !== 404 || new URL(response.url()).pathname !== missingPath) failures.push('Falha HTTP.');
    });
    return page;
  }

  const page = await newPage();
  const theme = page.getByRole('button', { name: 'Tema escuro' });
  const samples = [177273, 177261, 3319, 2942, 183315, 177581, 178063, 4247, 163621, 183319, 177269];
  const taxonomyPaths = [
    '/blog/',
    '/blog/page/2/',
    '/2010/',
    '/categorias/',
    '/category/direito-constitucional-2/',
    '/tags/',
    '/tag/gdpr/',
  ];
  const paths = [
    '/', ...taxonomyPaths, '/aviso-de-privacidade-geral/', '/buscar/', '/404.html',
    ...samples.map(id => archive.get(id).path),
  ];
  const fullWidths = new Set([
    '/', '/blog/', '/blog/page/2/', '/2010/', '/categorias/', '/category/direito-constitucional-2/',
    '/tags/', '/tag/gdpr/', '/aviso-de-privacidade-geral/', '/buscar/', archive.get(3319).path, archive.get(183315).path,
  ]);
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

  // Verificações funcionais da Sessão 5: taxonomias, paginação, arquivo anual, breadcrumb e prev/next.
  await visit('/category/direito-constitucional-2/', 'light');
  assert.equal(await page.locator('h1').innerText(), 'Direito constitucional');
  assert.equal(await page.locator('.lista-posts > li').count(), 73);

  await visit('/tag/gdpr/', 'light');
  assert.equal(await page.locator('h1').innerText(), 'GDPR');
  assert.equal(await page.locator('.lista-posts > li').count(), 38);

  await visit('/tags/', 'light');
  assert.ok(await page.locator('.alfa-barra a[href="#grupo-g"]').isVisible());
  assert.ok(await page.locator('#grupo-g a[href="/tag/gdpr/"]').count() === 1);

  await visit('/blog/page/2/', 'light');
  assert.equal(await page.locator('.lista-posts > li').count(), 25);
  assert.equal(await page.locator('a[rel="prev"]').getAttribute('href'), '/blog/');
  assert.equal(await page.locator('a[rel="next"]').getAttribute('href'), '/blog/page/3/');

  await visit('/2010/', 'light');
  assert.equal(await page.locator('h1').innerText(), 'Arquivo de 2010');
  assert.equal(await page.locator('.lista-posts > li').count(), 151);

  await visit('/aviso-de-privacidade-geral/', 'light');
  assert.equal(await page.locator('h1').innerText(), 'Aviso de Privacidade');
  assert.ok(await page.locator('footer [data-aviso]').isVisible());
  assert.equal(await page.locator('footer [data-aviso]').innerText(), ARCHIVE_NOTICE);
  assert.equal(await page.locator('footer nav a[href="/aviso-de-privacidade-geral/"]').innerText(), 'Privacidade');

  await visit('/sobre-o-autor/livros/', 'light');
  assert.equal(await page.locator('nav.trilha a[href="/sobre-o-autor/"]').count(), 1);
  assert.equal(await page.locator('nav.nav-autor a[aria-current="page"]').getAttribute('href'), '/sobre-o-autor/livros/');

  await visit(archive.get(180665).path, 'light');
  assert.ok(await page.locator('.post-categorias a').count() >= 1);
  assert.ok(await page.locator('.post-tags a').count() >= 1);
  assert.equal(await page.locator('.nav-posts a[rel="prev"]').count(), 1);
  assert.equal(await page.locator('.nav-posts a[rel="next"]').count(), 1);

  // Menu mobile <details> sem rolagem horizontal em 390 px.
  await page.setViewportSize({ width: 390, height: 850 });
  await visit('/', 'light');
  const details = page.locator('header details.menu');
  assert.ok(await details.isVisible());
  await details.locator('summary').click();
  assert.ok(await details.locator('nav a[href="/categorias/"]').isVisible());
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    'Rolagem horizontal com menu móvel aberto a 390 px');
  await details.locator('summary').click();

  await visit(archive.get(177581).path, 'light');
  assert.equal(await page.locator('.prose iframe, .prose form, .prose script').count(), 0);
  assert.equal(await page.locator('.prose a[href*="docs.google.com/forms/"]').count(), 1);

  await visit(archive.get(1707).path, 'light');
  assert.equal(await page.locator('.prose img, .prose iframe, .prose form, .prose script').count(), 0);
  assert.equal(await page.locator('.prose a[href*="mpassosbr.wordpress.com/"]').count(), 1);
  assert.ok(await page.locator('figure figcaption').isVisible());

  for (const [id, expectedCount] of [[178063, 2], [4247, 1], [163621, 59]]) {
    await visit(archive.get(id).path, 'light');
    const imgs = page.locator('.prose img');
    assert.equal(await imgs.count(), expectedCount, 'Contagem de imagens em ' + id);
    const total = await imgs.count();
    for (let i = 0; i < total; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.complete ? undefined : new Promise((ok, err) => {
        el.addEventListener('load', () => ok(), { once: true });
        el.addEventListener('error', () => err(new Error('Falha ao carregar ' + el.src)), { once: true });
      }));
      const ok = await img.evaluate(el => el.complete && el.naturalWidth > 0 && el.getAttribute('src').startsWith('/midia/'));
      assert.ok(ok, 'Imagem não carregada em ' + id + ' índice ' + i);
    }
  }

  await visit(archive.get(177269).path, 'light');
  assert.ok(await page.locator('.prose p').first().isVisible());
  assert.ok((await page.locator('.prose').innerText()).split(/\s+/).length >= 30);
  const missing = await page.goto(origin + missingPath);
  assert.equal(missing.status(), 404);
  assert.equal(await page.locator('h1').innerText(), 'Página não encontrada');
  assert.deepEqual(await page.locator('main a').evaluateAll(nodes => nodes.map(a => a.pathname)),
    ['/', '/blog/', '/buscar/']);

  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const path of paths) {
      await visit(path, colorScheme);
      for (const width of (fullWidths.has(path) ? [320, 390, 768, 1024, 1440] : [390, 1440])) {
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
  await noJs.setViewportSize({ width: 390, height: 850 });
  await noJs.goto(origin + '/buscar/');
  assert.equal(await noJs.locator('#tema').isVisible(), false);
  assert.equal(await noJs.locator('form').isVisible(), false);
  await noJs.locator('header details.menu summary').click();
  assert.ok(await noJs.locator('header details.menu nav a[href="/blog/"]').isVisible());
  const notice = noJs.locator('noscript');
  assert.ok(await notice.isVisible());
  assert.equal(await notice.innerText(), 'Ative o JavaScript para pesquisar.');
  assert.equal(await noJs.locator('html').evaluate(el => getComputedStyle(el).backgroundColor), colors.dark);
  await noJs.context().close();

  await page.setViewportSize({ width: 1440, height: 850 });
  async function search(term, message, colorScheme) {
    await page.emulateMedia({ colorScheme });
    await visit('/buscar/', colorScheme);
    await tabTo(page.locator('.pular'));
    await tabTo(page.locator('header a.marca'));
    const nav = page.locator('header nav.nav-desktop');
    for (const label of ['Início', 'Blog', 'Categorias', 'Sobre o autor', 'Sobre o site', 'Buscar']) {
      await tabTo(nav.getByRole('link', { name: label, exact: true }));
    }
    await tabTo(theme);
    await tabTo(page.getByRole('searchbox'));
    await page.keyboard.type(term);
    await page.keyboard.press('Enter');
    const status = page.getByRole('status');
    await status.filter({ hasText: message }).waitFor();
    if (typeof message === 'string') assert.equal(await status.innerText(), message);
    assert.equal(page.url(), origin + '/buscar/');
  }

  const result = page.getByRole('list', { name: 'Resultados' }).getByRole('link');
  const found = /^\d+ resultados?\.$/;
  for (const [term, id] of [[terms[2], 180665], [terms[3], 177261]]) {
    await search(term, found, 'dark');
    const link = page.locator('#resultados a[href$="' + archive.get(id).path + '"]');
    assert.equal(await link.innerText(), archive.get(id).title);
    await tabTo(page.getByRole('button', { name: 'Buscar', exact: true }));
    await tabTo(result.first());
    await link.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(origin + archive.get(id).path);
    assert.equal(await page.locator('h1').innerText(), archive.get(id).title);
  }
  await search(terms[4], found, 'light');
  assert.ok(await result.count() > 1);
  assert.ok(loaded.has('/pagefind/pagefind.js'));
  assert.ok(loaded.has('/pagefind/wasm.pt-br.pagefind'));
  await search(terms[1], 'Nenhum resultado.', 'light');
  assert.equal(await result.count(), 0);
  await search(terms[1], 'Nenhum resultado.', 'dark');
  assert.equal(await result.count(), 0);
  await page.waitForLoadState('networkidle');
  assert.deepEqual(failures, []);
  console.log(paths.length, 'páginas da amostra em dois temas, menu móvel sem JS, taxonomias, paginação, impressão, larguras responsivas e HTTP 404 conferidos.');
  console.log('Armazenamento indisponível, preferência inválida, sem JS e 2 fontes sem duplicação verificados.');
  console.log('Chromium %s com JS e WASM, busca vazia, múltiplos resultados, post e página filha verificados.', browser.version());
  console.log('0 violações de CSP, 0 workers, 0 requisições externas e 0 termos transmitidos.');
} finally {
  try {
    await browser?.close();
  } finally {
    server.closeAllConnections();
    if (server.listening) await new Promise(resolve => server.close(resolve));
  }
}
