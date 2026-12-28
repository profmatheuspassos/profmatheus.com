import assert from 'node:assert/strict';
import { test } from 'node:test';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import {
  RSS_LIMIT,
  cleanExcerpt,
  escapeXml,
  renderRssXml,
  stripInvalidXmlChars,
  toRfc2822,
} from '../src/lib/rss.mjs';
import { RSS_PATH, SITE_NAME, siteUrl } from '../src/lib/site.mjs';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  isArray: (_name, jPath) => ['rss.channel.item', 'rss.channel.item.category'].includes(jPath),
});

function makePost(index, overrides = {}) {
  const day = String((index % 28) + 1).padStart(2, '0');
  const month = String((Math.floor(index / 28) % 12) + 1).padStart(2, '0');
  const year = String(2015 + Math.floor(index / 336));
  const pubDate = `${year}-${month}-${day}`;
  const slug = `post-${String(index).padStart(2, '0')}`;
  return {
    id: `${pubDate}-${slug}`,
    data: {
      title: `Post ${index} & "Teste"`,
      pubDate,
      slug,
      draft: false,
      categories: ['politica'],
      ...overrides.data,
    },
    rendered: { html: `<p>Conteúdo limpo do post <strong>${index}</strong>.</p>` },
    ...overrides,
  };
}

test('remove caracteres de controle inválidos em XML 1.0 e escapa entidades', () => {
  assert.equal(stripInvalidXmlChars('a\u0000b\u0007c\u000Bd\u001Fe\tf\ng'), 'abcde\tf\ng');
  assert.equal(escapeXml(`A & <B> "C" 'D'\u0000`), 'A &amp; &lt;B&gt; &quot;C&quot; &apos;D&apos;');
});

test('cleanExcerpt prioriza description, extrai texto de HTML renderizado e trunca em palavra', () => {
  assert.equal(
    cleanExcerpt({ id: 'p1', data: { description: '  Resumo\u0008  explícito  ' }, rendered: { html: '<p>Outro</p>' } }),
    'Resumo explícito',
  );
  assert.equal(
    cleanExcerpt({ id: 'p2', data: {}, rendered: { html: '<h2>Título</h2><p>Texto com <em>ênfase</em> e\nquebra.</p>' } }),
    'TítuloTexto com ênfase e quebra.',
  );
  const longText = 'palavra '.repeat(60).trim();
  const excerpt = cleanExcerpt({ id: 'p3', data: {}, rendered: { html: `<p>${longText}</p>` } }, 50);
  assert.ok(excerpt.endsWith('…'));
  assert.ok(excerpt.length <= 51);
  assert.throws(() => cleanExcerpt({ id: 'vazio', data: {}, rendered: { html: '   ' } }), /vazio/);
});

test('renderRssXml gera RSS 2.0 válido, determinístico e limitado aos 30 posts publicados mais recentes', () => {
  const posts = [];
  for (let i = 1; i <= 35; i++) posts.push(makePost(i));
  posts.push(makePost(99, { data: { pubDate: '2025-01-01', slug: 'rascunho', draft: true } }));

  const xml1 = renderRssXml(posts);
  const xml2 = renderRssXml(posts);
  assert.equal(xml1, xml2);
  assert.equal(XMLValidator.validate(xml1), true);

  const parsed = parser.parse(xml1);
  const channel = parsed.rss.channel;
  assert.equal(parsed.rss['@_version'], '2.0');
  assert.equal(channel.title, SITE_NAME);
  assert.equal(channel.link, siteUrl('/'));
  assert.equal(channel.language, 'pt-BR');
  assert.equal(channel['atom:link']['@_href'], siteUrl(RSS_PATH));
  assert.equal(channel['atom:link']['@_rel'], 'self');
  assert.equal(channel.item.length, RSS_LIMIT);
  assert.equal(channel.lastBuildDate, toRfc2822(makePost(35).data.pubDate));
  assert.equal(channel.item[0].link, siteUrl('/2015/02/08/post-35/'));
  assert.equal(channel.item[0].guid['#text'], siteUrl('/2015/02/08/post-35/'));
  assert.equal(channel.item[0].category[0], 'Política');
  assert.doesNotMatch(channel.item[0].description, /<[^>]+>/);
});
