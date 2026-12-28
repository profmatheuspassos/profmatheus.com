import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import domino from '@mixmark-io/domino';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import sharp from 'sharp';
import { parse } from 'yaml';
import { ARCHIVE_NOTICE, PUBLIC_CONTACT_EMAIL, SITE_URL, SITE_NAME, LANGUAGE, RSS_PATH, SITEMAP_PATH, siteUrl } from '../src/lib/site.mjs';
import { RSS_LIMIT, toRfc2822 } from '../src/lib/rss.mjs';
import { FIXED_REDIRECTS, readCsp, renderHtaccess } from './htaccess.mjs';
import { privacy } from './importar-wordpress.mjs';
import { archive, catalog, excluded, nativePages, sourceFile } from './piloto.mjs';
import { POSTS_PER_PAGE, blogPageCount, blogPageRoute, formatDate } from '../src/lib/editorial.mjs';
import {
  CATEGORY_LABELS,
  TAG_ALIASES,
  TAG_LABELS,
  categoryRoute,
  tagRoute,
  yearRoute,
} from '../src/lib/taxonomias.mjs';

const routes = new Map([
  ['/blog/', 'blog/index.html'],
  ['/categorias/', 'categorias/index.html'],
  ['/tags/', 'tags/index.html'],
  ['/buscar/', 'buscar/index.html'],
  ['/404.html', '404.html'],
]);
const editorial = new Map();
for (const [id, entry] of archive) {
  editorial.set(entry.path, { ...entry, id });
  routes.set(entry.path, entry.path.slice(1) + 'index.html');
}
for (const [path, entry] of nativePages) {
  editorial.set(path, { ...entry, id: 0 });
  routes.set(path, path.slice(1) + 'index.html');
}

const orderedPosts = [...archive.values()]
  .filter(entry => entry.type === 'post')
  .sort((a, b) => b.pubDate.localeCompare(a.pubDate) || a.slug.localeCompare(b.slug));
const totalBlogPages = blogPageCount(orderedPosts.length);
assert.equal(totalBlogPages, 31);
for (let p = 2; p <= totalBlogPages; p++) {
  const path = blogPageRoute(p);
  routes.set(path, path.slice(1) + 'index.html');
}

const removed = new Map([...excluded]
  .filter(id => id !== 177216 && !nativePages.has(catalog.get(id).path))
  .map(id => [catalog.get(id).path, id]));
const historical404 = new Map();
// Assinatura dos pares de ID editorial e URL legada, medidos após a revisão institucional da Sessão 7.
const legacyDigest = '5b6bcb17068a3421f2560ae98f018d41c69fb147aebc32d02f0f503ab5983ec2';
const checked = new Set();

const categoryCounts = new Map();
const tagCounts = new Map();
const yearCounts = new Map();

async function checkFile(file) {
  if (checked.has(file)) return;
  const info = await stat(join('dist', file));
  assert.ok(info.isFile() && info.size > 0, 'Arquivo vazio ou inválido: ' + file);
  checked.add(file);
}

async function checkSources() {
  const files = await readdir('src/content', { recursive: true });
  const sources = files.filter(name => name.endsWith('.md'));
  assert.equal(sources.length, archive.size + nativePages.size);
  const remaining = new Map(archive);
  const remainingNative = new Map(nativePages);
  for (const file of sources) {
    const text = await readFile(join('src/content', file), 'utf8');
    const data = parse(text.split(/^---$/m)[1]);
    let item;
    let itemId;
    if (data.wordpressId === undefined) {
      item = remainingNative.get(data.path);
      assert.ok(item, 'Página nativa inesperada ou repetida: ' + data.path);
      remainingNative.delete(data.path);
      itemId = 0;
    } else {
      item = remaining.get(data.wordpressId);
      assert.ok(item, 'ID ausente, repetido ou fora do acervo.');
      remaining.delete(data.wordpressId);
      itemId = data.wordpressId;
    }
    assert.equal(data.title, item.title);
    assert.equal(data.pubDate, item.pubDate);
    assert.equal(data.draft ?? false, false);
    privacy(text, itemId);
    assert.equal(file, sourceFile(item));
    if (item.type === 'post') {
      assert.equal(data.slug, item.slug);
      const year = data.pubDate.slice(0, 4);
      yearCounts.set(year, (yearCounts.get(year) ?? 0) + 1);
      const cats = Array.isArray(data.categories) ? data.categories : [];
      assert.ok(cats.length > 0, 'Post sem categoria: ' + item.slug);
      assert.equal(new Set(cats).size, cats.length, 'Categoria duplicada em ' + item.slug);
      for (const c of cats) {
        assert.ok(Object.hasOwn(CATEGORY_LABELS, c), 'Categoria sem rótulo: ' + c);
        categoryCounts.set(c, (categoryCounts.get(c) ?? 0) + 1);
      }
      const tags = Array.isArray(data.tags) ? data.tags : [];
      assert.equal(new Set(tags).size, tags.length, 'Tag duplicada em ' + item.slug);
      for (const t of tags) {
        assert.ok(!Object.hasOwn(TAG_ALIASES, t), 'Alias residual D3 em ' + item.slug + ': ' + t);
        assert.ok(Object.hasOwn(TAG_LABELS, t), 'Tag sem rótulo: ' + t);
        tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
      }
    } else {
      assert.equal(data.path, item.path);
    }
    assert.ok(!/<!--|<(?:script|iframe|form)\b/i.test(text), 'Marcação editorial inesperada.');
  }
  assert.equal(remaining.size, 0);
  assert.equal(remainingNative.size, 0);

  assert.equal(yearCounts.size, 12);
  assert.equal(categoryCounts.size, 46);
  assert.equal(tagCounts.size, 1481);
  for (const year of yearCounts.keys()) {
    const path = yearRoute(year);
    routes.set(path, path.slice(1) + 'index.html');
  }
  for (const slug of categoryCounts.keys()) {
    const path = categoryRoute(slug);
    routes.set(path, path.slice(1) + 'index.html');
  }
  for (const slug of tagCounts.keys()) {
    const path = tagRoute(slug);
    routes.set(path, path.slice(1) + 'index.html');
  }
  assert.equal(routes.size, 2370);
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
  const stylesheets = new Map();
  const anchors = new Map();
  const fragments = [];
  const legacy = [];
  const retired = new Set();
  const seenBlogPosts = [];
  const indexableRoutes = new Set();

  for (const [path, file] of routes) {
    await checkFile(file);
    const html = await readFile(join('dist', file), 'utf8');
    const item = editorial.get(path);
    privacy(html, item?.id ?? 0);
    assert.ok(!/acervoteste|página temporária|pagefind-ui/i.test(html), 'Conteúdo provisório ou módulo inesperado.');
    const doc = domino.createDocument(html);
    privacy(doc.body.textContent, item?.id ?? 0);
    const ids = Array.from(doc.querySelectorAll('[id]'), el => el.id);
    assert.equal(new Set(ids).size, ids.length, 'ID HTML duplicado em ' + (item?.id ?? path));
    anchors.set(path, new Set(ids));
    assert.equal(doc.querySelectorAll('main').length, 1);
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(doc.querySelectorAll('header a.marca[href="/"]').length, 1);
    assert.equal(doc.querySelectorAll('header nav.nav-desktop a').length, 6);
    assert.equal(doc.querySelectorAll('header details.menu nav a').length, 6);
    assert.equal(doc.querySelectorAll('header button#tema[hidden]').length, 1);
    assert.equal(doc.querySelectorAll('footer').length, 1);
    assert.equal(doc.querySelectorAll('footer nav a').length, 9);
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
    assert.deepEqual(scripts, ['script-src', "'self'", "'wasm-unsafe-eval'", "'sha256-" + hash + "'"]);
    const modules = Array.from(doc.querySelectorAll('script[src]'));
    assert.equal(doc.querySelectorAll('script').length, 1 + modules.length);
    assert.deepEqual(modules.map(node => {
      assert.equal(node.getAttribute('type'), 'module');
      const src = node.getAttribute('src');
      return src.match(/^\/_astro\/(AlternadorTema|buscar)\.astro_[\w-]+\.[\w-]+\.js$/)?.[1];
    }), path === '/buscar/' ? ['AlternadorTema', 'buscar'] : ['AlternadorTema']);
    const preload = doc.querySelectorAll('link[rel=preload][as=font][crossorigin]');
    assert.equal(preload.length, 1);
    assert.equal(preload[0].getAttribute('href'), '/' + fonts[1]);
    const sheet = doc.querySelector('link[rel=stylesheet]').getAttribute('href');
    if (!stylesheets.has(sheet)) stylesheets.set(sheet, await readFile(join('dist', sheet), 'utf8'));
    const css = stylesheets.get(sheet);
    for (const font of fonts) assert.ok(css.includes('/' + font));
    assert.doesNotMatch(css, /url\(['"]?(?:data:|https?:|\/\/)/i);

    const robots = doc.querySelector('meta[name=robots]');
    const isBlogSubpage = path.startsWith('/blog/page/');
    const tagMatch = path.match(/^\/tag\/([^/]+)\/$/);
    const isLongTailTag = Boolean(tagMatch && (tagCounts.get(tagMatch[1]) ?? 0) < 3);
    if (path === '/404.html') {
      assert.equal(robots?.getAttribute('content'), 'noindex');
    } else if (isBlogSubpage || isLongTailTag) {
      assert.equal(robots?.getAttribute('content'), 'noindex, follow', 'Esperado noindex, follow em ' + path);
    } else {
      assert.equal(robots ?? null, null, 'meta robots inesperado em ' + path);
      indexableRoutes.add(path);
    }

    const rssAlternate = doc.querySelectorAll('link[rel=alternate][type="application/rss+xml"]');
    assert.equal(rssAlternate.length, 1, 'Esperado link alternate RSS em ' + path);
    assert.equal(rssAlternate[0].getAttribute('href'), RSS_PATH);

    assert.equal(doc.documentElement.lang, LANGUAGE);
    assert.ok(doc.title && doc.querySelector('main h1'));
    const canonical = doc.querySelectorAll('link[rel=canonical]');
    assert.equal(canonical.length, path === '/404.html' ? 0 : 1);
    if (canonical.length) assert.equal(canonical[0].getAttribute('href'), siteUrl(path));
    assert.equal(doc.querySelectorAll('[data-pagefind-body]').length, item ? 1 : 0);
    assert.equal(doc.querySelectorAll('form').length, path === '/buscar/' ? 1 : 0);

    if (path === '/blog/' || isBlogSubpage) {
      const pageNum = path === '/blog/' ? 1 : Number(path.match(/^\/blog\/page\/(\d+)\/$/)[1]);
      const expectedSlice = orderedPosts.slice((pageNum - 1) * POSTS_PER_PAGE, pageNum * POSTS_PER_PAGE);
      const cards = doc.querySelectorAll('.lista-posts > li > article.cartao');
      assert.equal(cards.length, expectedSlice.length, 'Contagem de cartões em ' + path);
      for (const [i, card] of Array.from(cards).entries()) {
        const link = card.querySelector('h2 a');
        assert.equal(link.getAttribute('href'), expectedSlice[i].path);
        assert.equal(link.textContent, expectedSlice[i].title);
        assert.equal(card.querySelector('time').getAttribute('datetime'), expectedSlice[i].pubDate);
        seenBlogPosts.push(expectedSlice[i].path);
      }
    }

    if (item) {
      assert.equal(doc.querySelector('[data-pagefind-body] h1').textContent, item.title);
      const time = doc.querySelector('.data time');
      assert.equal(time.getAttribute('datetime'), item.pubDate);
      assert.equal(time.textContent, formatDate(item.pubDate));
      const body = doc.querySelector('.prose');
      assert.ok(body.textContent.trim() || body.querySelector('img'));
      assert.equal(doc.querySelectorAll('iframe,form,object,embed,[srcset],style').length, 0);
      assert.equal(body.querySelectorAll('script,link,meta,base,a a,:not(img)[src]').length, 0);
      for (const img of Array.from(doc.querySelectorAll('img'))) {
        const src = img.getAttribute('src') ?? '';
        assert.ok(src.startsWith('/midia/'), 'Imagem fora de /midia/ em ' + item.id + ': ' + src);
        assert.ok(img.hasAttribute('alt') && img.getAttribute('alt').trim().length > 0,
          'Atributo alt ausente ou vazio em ' + (item.id || path) + ': ' + src);
        assert.equal(img.getAttribute('loading'), 'lazy');
        assert.equal(img.getAttribute('decoding'), 'async');
      }
      assert.ok(!/<!--|\[(?:caption|embed|youtube|polldaddy|wpvideo|contact-form|wpforms|metaslider)\b/i.test(body.innerHTML),
        'Comando editorial no HTML.');
      if (item.id === 183319) assert.equal((body.textContent.match(/\[código removido no acervo\]/g) ?? []).length, 6);
      if (item.id === 177269) {
        assert.ok(!body.textContent.includes('[e-mail removido no acervo]'));
        assert.ok(body.textContent.split(/\s+/).length >= 30);
      }
      if (item.id === 183315) assert.equal(body.querySelectorAll('pre').length, 4);
    }

    for (const element of doc.querySelectorAll('[href], [src]')) {
      const value = element.getAttribute('href') ?? element.getAttribute('src');
      const url = new URL(value, siteUrl(path));
      if (element.localName === 'a') {
        if (url.protocol === 'mailto:') {
          assert.equal(url.pathname.toLowerCase(), PUBLIC_CONTACT_EMAIL, 'mailto não autorizado em ' + path);
          assert.ok(path === '/contato/' || path === '/aviso-de-privacidade-geral/', 'mailto fora de página autorizada: ' + path);
          continue;
        }
        assert.ok(['http:', 'https:'].includes(url.protocol) && !url.username && !url.password);
        const archivedLink = item && element.closest('.prose');
        if (url.hostname.replace(/^www\./, '') !== new URL(SITE_URL).hostname) {
          assert.ok(archivedLink, 'Link de navegação externo em ' + path + ': ' + url.href);
          continue;
        }
        if (archivedLink && (url.pathname.startsWith('/midia/') || url.pathname.startsWith('/wp-content/uploads/'))) {
          assert.equal(url.origin, SITE_URL);
          await checkFile(decodeURIComponent(url.pathname).slice(1));
          continue;
        }
        if (archivedLink && removed.has(url.pathname)) {
          assert.equal(historical404.get(item.id), removed.get(url.pathname));
          assert.equal(url.href, siteUrl(url.pathname));
          retired.add(item.id);
          continue;
        }
        if (archivedLink && !routes.has(url.pathname)) {
          legacy.push(item.id + ' ' + url.href);
          continue;
        }
        if (!archivedLink) assert.equal(url.origin, SITE_URL);
      } else {
        assert.equal(url.origin, SITE_URL, 'Recurso fora da origem permitida.');
      }
      await checkFile(routes.get(url.pathname) ?? decodeURIComponent(url.pathname).slice(1));
      if (url.hash) fragments.push([url.pathname, decodeURIComponent(url.hash.slice(1))]);
    }
  }

  assert.equal(seenBlogPosts.length, orderedPosts.length);
  assert.equal(new Set(seenBlogPosts).size, orderedPosts.length);
  assert.equal(retired.size, historical404.size);
  assert.equal(createHash('sha256').update(legacy.sort().join('\n')).digest('hex'), legacyDigest,
    'Conjunto de referências históricas divergente.');
  for (const [path, fragment] of fragments) assert.ok(anchors.get(path)?.has(fragment), 'Fragmento ausente: ' + path + '#' + fragment);
  return indexableRoutes;
}

async function checkRobots() {
  const robots = await readFile(join('dist', 'robots.txt'), 'utf8');
  assert.equal(robots, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl(SITEMAP_PATH)}\n`);
}

async function checkSitemap(indexableRoutes) {
  const xml = await readFile(join('dist', 'sitemap.xml'), 'utf8');
  assert.equal(XMLValidator.validate(xml), true, 'XML inválido em dist/sitemap.xml.');
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    isArray: (_name, jPath) => jPath === 'urlset.url',
  });
  const doc = parser.parse(xml);
  assert.equal(doc.urlset?.['@_xmlns'], 'http://www.sitemaps.org/schemas/sitemap/0.9');
  const entries = doc.urlset.url ?? [];
  assert.equal(entries.length, 1351, 'Esperadas exatamente 1.351 URLs no sitemap.xml.');
  assert.ok(entries.every(entry => !Object.hasOwn(entry, 'lastmod')), 'sitemap.xml não deve conter lastmod.');
  const locs = entries.map(entry => entry.loc);
  assert.equal(new Set(locs).size, locs.length, 'URL duplicada em sitemap.xml.');
  assert.deepEqual([...locs].sort(), [...indexableRoutes].map(siteUrl).sort(),
    'sitemap.xml diverge das rotas HTML indexáveis.');
}

async function checkRss() {
  const xml = await readFile(join('dist', 'rss.xml'), 'utf8');
  privacy(xml, 0);
  assert.equal(XMLValidator.validate(xml), true, 'XML inválido em dist/rss.xml.');
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    isArray: (_name, jPath) => ['rss.channel.item', 'rss.channel.item.category'].includes(jPath),
  });
  const doc = parser.parse(xml);
  assert.equal(doc.rss?.['@_version'], '2.0');
  const channel = doc.rss?.channel;
  assert.equal(channel?.title, SITE_NAME);
  assert.equal(channel?.link, siteUrl('/'));
  assert.equal(channel?.language, LANGUAGE);
  assert.equal(channel?.['atom:link']?.['@_href'], siteUrl(RSS_PATH));
  assert.equal(channel?.['atom:link']?.['@_rel'], 'self');
  assert.equal(channel?.lastBuildDate, toRfc2822(orderedPosts[0].pubDate));
  const items = channel?.item ?? [];
  assert.equal(items.length, RSS_LIMIT, 'Esperados exatamente 30 itens no rss.xml.');
  for (const [i, item] of items.entries()) {
    const expected = orderedPosts[i];
    const expectedLink = siteUrl(expected.path);
    assert.equal(item.title, expected.title);
    assert.equal(item.link, expectedLink);
    assert.equal(item.guid?.['#text'], expectedLink);
    assert.equal(item.pubDate, toRfc2822(expected.pubDate));
    assert.ok(typeof item.description === 'string' && item.description.trim().length > 0,
      'Descrição vazia no RSS para ' + expected.slug);
    assert.doesNotMatch(item.description, /<[^>]+>/, 'HTML cru na descrição RSS de ' + expected.slug);
  }
}

function checkHtaccessRules(htaccess) {
  assert.ok(htaccess.includes('AddType application/rss+xml .xml'));
  assert.ok(htaccess.includes('AddCharset utf-8 .xml'));
  assert.ok(htaccess.includes('ForceType application/xml'));
  assert.ok(htaccess.includes('AddType application/pdf .pdf'));
  assert.ok(htaccess.includes('Header always set Cross-Origin-Opener-Policy "same-origin"'));
  assert.ok(htaccess.includes('Header always set Cross-Origin-Resource-Policy "same-origin"'));

  const legacySection = htaccess.split('# HTTP e www chegam ao HTTPS canônico')[0];
  const validTargets = new Set([...routes.keys(), RSS_PATH]);
  const rules = [];
  let pendingConds = [];
  for (const rawLine of legacySection.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('RewriteCond ')) {
      pendingConds.push(line.slice('RewriteCond '.length));
      continue;
    }
    if (line.startsWith('RewriteRule ')) {
      const m = line.match(/^RewriteRule\s+"([^"]+)"\s+(?:"([^"]+)"|(-))\s+\[([^\]]+)\]$/);
      assert.ok(m, 'RewriteRule legada inesperada: ' + line);
      const [, pattern, target, dash, flagsStr] = m;
      const flags = flagsStr.split(',');
      rules.push({ conds: pendingConds, pattern, target: target ?? dash, flags });
      pendingConds = [];
      if (target && !target.includes('$1') && !target.includes('%{')) {
        const destUrl = new URL(target);
        assert.equal(destUrl.origin, SITE_URL);
        assert.ok(validTargets.has(destUrl.pathname), 'Destino de 301 ausente em dist/: ' + target);
      }
    }
  }

  for (const { to } of FIXED_REDIRECTS) assert.ok(validTargets.has(to));
  for (const [alias, canonical] of Object.entries(TAG_ALIASES)) {
    assert.ok(legacySection.includes(`^tag/${alias}(?:/page/[1-9][0-9]*)?/?$`), 'Alias D3 ausente no .htaccess: ' + alias);
    assert.ok(validTargets.has(`/tag/${canonical}/`), 'Destino canônico ausente em dist/: ' + canonical);
  }

  // Nenhuma rota real do build (sem query string) pode ser capturada por regras legadas 301/410/404.
  const allLivePaths = [...routes.keys(), RSS_PATH, SITEMAP_PATH, '/robots.txt'];
  for (const livePath of allLivePaths) {
    const rel = livePath.slice(1);
    for (const { conds, pattern, flags } of rules) {
      if (conds.some(c => c.startsWith('%{QUERY_STRING}'))) continue;
      const re = new RegExp(pattern, flags.includes('NC') ? 'i' : '');
      assert.ok(!re.test(rel), `Rota real ${livePath} capturada por regra legada: ${pattern}`);
    }
  }
}

async function checkMedia() {
  const mediaRoot = join('dist', 'midia');
  const entries = await readdir(mediaRoot, { recursive: true });
  const images = [];
  for (const rel of entries) {
    const full = join(mediaRoot, rel);
    const info = await stat(full);
    if (!info.isFile()) continue;
    assert.ok(info.size > 0, 'Imagem vazia: ' + rel);
    const ext = extname(rel).toLowerCase();
    assert.ok(ext === '.webp' || ext === '.gif', 'Extensão inesperada em dist/midia: ' + rel);
    const meta = await sharp(full, { animated: true }).metadata();
    assert.ok(!meta.exif && !meta.iptc && !meta.xmp, 'Metadados residuais em dist/midia/' + rel);
    const frameHeight = meta.pageHeight ?? meta.height;
    assert.ok(meta.width <= 1600 && frameHeight <= 1600, 'Dimensão acima de 1600 px em dist/midia/' + rel);
    images.push(rel);
  }
  assert.equal(images.length, 176, 'Esperadas exatamente 176 imagens em dist/midia/.');
  const docRoot = join('dist', 'wp-content', 'uploads');
  const docEntries = await readdir(docRoot, { recursive: true });
  let docs = 0;
  for (const rel of docEntries) {
    const info = await stat(join(docRoot, rel));
    if (info.isFile()) {
      assert.ok(info.size > 0, 'Documento vazio: ' + rel);
      docs++;
    }
  }
  assert.equal(docs, 25, 'Esperados exatamente 25 documentos em dist/wp-content/uploads/.');
}

async function checkSearch() {
  const base = pathToFileURL(resolve('dist/pagefind') + '/');
  const manifest = JSON.parse(await readFile(new URL('pagefind-entry.json', base), 'utf8'));
  assert.equal(manifest.version, '1.6.0');
  assert.deepEqual(Object.keys(manifest.languages), ['pt-br']);
  const language = manifest.languages['pt-br'];
  assert.equal(language.page_count, 796);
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
    const all = await index.search(null);
    const titles = new Map();
    for (let i = 0; i < all.results.length; i += 24) {
      const batch = await Promise.all(all.results.slice(i, i + 24).map(result => result.data()));
      for (const entry of batch) titles.set(entry.url, entry.meta.title);
    }
    assert.equal(all.results.length, 796);
    assert.equal(titles.size, editorial.size);
    for (const [path, { title }] of editorial) assert.equal(titles.get(path), title);
    for (const [term, id] of [['indigestão', 180665], ['criptomoedas', 177261]]) {
      const { results } = await index.search(term);
      const urls = await Promise.all(results.map(async result => (await result.data()).url));
      assert.ok(urls.includes(archive.get(id).path));
    }
  } finally {
    globalThis.fetch = originalFetch;
    await index?.destroy();
  }
}

async function checkDistHygiene() {
  const files = await readdir('dist', { recursive: true });
  const emailRe = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  // Exceção documentada (S7-4B): bundles padrão de UI do Pagefind não carregados pelo site.
  const unusedPagefindUi = new Set([
    'pagefind/pagefind-ui.js',
    'pagefind/pagefind-component-ui.js',
  ]);
  for (const rel of files) {
    assert.ok(!rel.endsWith('.map'), 'Source map inesperado em dist/: ' + rel);
    if (!/\.(?:html|css|js|mjs|xml|txt|json)$/i.test(rel)) continue;
    const text = await readFile(join('dist', rel), 'utf8');
    if (/\.(?:css|js|mjs)$/i.test(rel)) {
      assert.ok(!/sourceMappingURL/i.test(text), 'sourceMappingURL inesperado em dist/' + rel);
    }
    if (unusedPagefindUi.has(rel)) continue;
    for (const match of text.matchAll(emailRe)) {
      const found = match[0].toLowerCase();
      assert.equal(found, PUBLIC_CONTACT_EMAIL, 'E-mail inesperado em dist/' + rel);
    }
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
await checkSources();
const indexableRoutes = await checkHtml(policy);
await checkRobots();
await checkSitemap(indexableRoutes);
await checkRss();
checkHtaccessRules(htaccess);
await checkMedia();
await checkDistHygiene();
await checkSearch();
console.log('2370 HTMLs, 1351 URLs no sitemap, 30 itens no RSS, robots.txt, .htaccess, 46 categorias, 1481 tags, 12 anos, 31 páginas de blog, 176 mídias (0 EXIF), 25 documentos, higiene de dist/, links, canonical, noindex, tema, 2 WOFF2, CSP, HSTS, COOP/CORP e 796 documentos Pagefind em pt-br conferidos.');
