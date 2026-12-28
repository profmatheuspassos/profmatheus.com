import assert from 'node:assert/strict';
import { test } from 'node:test';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { MIN_INDEXABLE_TAG_POSTS, collectSitemapPaths, renderSitemapXml } from '../src/lib/sitemap.mjs';
import { siteUrl } from '../src/lib/site.mjs';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  isArray: (_name, jPath) => jPath === 'urlset.url',
});

test('collectSitemapPaths inclui apenas rotas indexáveis e exclui rascunhos e tags < 3 posts', () => {
  const posts = [
    { id: '2020-01-03-a', data: { pubDate: '2020-01-03', slug: 'a', draft: false, categories: ['politica'], tags: ['gdpr', 'altcoins'] } },
    { id: '2020-01-02-b', data: { pubDate: '2020-01-02', slug: 'b', draft: false, categories: ['politica'], tags: ['gdpr', 'altcoins'] } },
    { id: '2020-01-01-c', data: { pubDate: '2020-01-01', slug: 'c', draft: false, categories: ['direito'], tags: ['gdpr'] } },
    { id: '2021-01-01-d', data: { pubDate: '2021-01-01', slug: 'd', draft: true, categories: ['direito'], tags: ['altcoins'] } },
  ];
  const pages = [
    { id: 'bem-vindo', data: { pubDate: '2017-05-01', path: '/', draft: false } },
    { id: 'sobre', data: { pubDate: '2017-05-02', path: '/sobre-o-autor/', draft: false } },
    { id: 'rascunho', data: { pubDate: '2017-05-03', path: '/privada/', draft: true } },
  ];

  assert.equal(MIN_INDEXABLE_TAG_POSTS, 3);
  const paths = collectSitemapPaths(posts, pages);

  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/blog/'));
  assert.ok(paths.includes('/categorias/'));
  assert.ok(paths.includes('/tags/'));
  assert.ok(paths.includes('/buscar/'));
  assert.ok(paths.includes('/sobre-o-autor/'));
  assert.ok(paths.includes('/2020/'));
  assert.ok(paths.includes('/category/politica/'));
  assert.ok(paths.includes('/category/direito/'));
  assert.ok(paths.includes('/tag/gdpr/'));

  assert.ok(!paths.includes('/tag/altcoins/'));
  assert.ok(!paths.includes('/2021/'));
  assert.ok(!paths.includes('/privada/'));
  assert.ok(!paths.includes('/404.html'));
  assert.ok(!paths.some(p => p.startsWith('/blog/page/')));
  assert.equal(new Set(paths).size, paths.length);
});

test('renderSitemapXml gera XML válido sem lastmod e com URLs absolutas', () => {
  const xml = renderSitemapXml(['/', '/blog/', '/tag/gdpr/']);
  assert.equal(XMLValidator.validate(xml), true);
  const parsed = parser.parse(xml);
  assert.equal(parsed.urlset['@_xmlns'], 'http://www.sitemaps.org/schemas/sitemap/0.9');
  assert.deepEqual(
    parsed.urlset.url.map(entry => entry.loc),
    [siteUrl('/'), siteUrl('/blog/'), siteUrl('/tag/gdpr/')],
  );
  assert.ok(parsed.urlset.url.every(entry => !Object.hasOwn(entry, 'lastmod')));
});
