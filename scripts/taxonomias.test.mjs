import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CATEGORY_LABELS,
  TAG_ALIASES,
  TAG_LABELS,
  categoryLabel,
  categoryRoute,
  collectCategories,
  collectTags,
  collectYears,
  groupTagsByInitial,
  normalizeTags,
  tagLabel,
  tagRoute,
  yearRoute,
} from '../src/lib/taxonomias.mjs';

test('catálogo D3 contém 46 categorias, 1.481 tags canônicas e 57 aliases sem ciclos', () => {
  assert.equal(Object.keys(CATEGORY_LABELS).length, 46);
  assert.equal(Object.keys(TAG_LABELS).length, 1481);
  assert.equal(Object.keys(TAG_ALIASES).length, 57);
  assert.equal(TAG_ALIASES.rgpd, 'gdpr');
  assert.equal(TAG_ALIASES['regulamento-geral-de-protecao-de-dados'], 'gdpr');
  assert.equal(tagLabel('gdpr'), 'GDPR');
  for (const [alias, canonical] of Object.entries(TAG_ALIASES)) {
    assert.ok(!Object.hasOwn(TAG_LABELS, alias), 'Alias presente em TAG_LABELS: ' + alias);
    assert.ok(Object.hasOwn(TAG_LABELS, canonical), 'Canônico ausente em TAG_LABELS: ' + canonical);
    assert.ok(!Object.hasOwn(TAG_ALIASES, canonical), 'Ciclo ou cadeia em TAG_ALIASES: ' + canonical);
  }
});

test('rótulos limpos e rotas preservam slugs legados', () => {
  assert.equal(categoryLabel('direito-constitucional-2'), 'Direito constitucional');
  assert.equal(categoryRoute('direito-constitucional-2'), '/category/direito-constitucional-2/');
  assert.equal(categoryLabel('direito-eleitoral-2'), 'Direito eleitoral');
  assert.equal(categoryLabel('technolawpt'), 'TechnoLawPT');
  assert.equal(categoryLabel('uncategorized'), 'Sem categoria');
  assert.equal(tagRoute('gdpr'), '/tag/gdpr/');
  assert.equal(yearRoute('2010'), '/2010/');
  assert.throws(() => categoryLabel('inexistente'), /Categoria sem rótulo/);
  assert.throws(() => tagLabel('rgpd'), /Alias residual/);
  assert.throws(() => tagLabel('inexistente'), /Tag sem rótulo/);
  assert.throws(() => yearRoute('20a0'), /Ano inválido/);
});

test('normalizeTags aplica aliases, deduplica e preserva ordem da primeira ocorrência', () => {
  assert.deepEqual(
    normalizeTags(['rgpd', 'gdpr', 'regulamento-geral-de-protecao-de-dados', 'dpo', 'data-protection-officer']),
    ['gdpr', 'dpo'],
  );
  assert.deepEqual(normalizeTags(['dilma-rousseff', 'dilma', 'pt']), ['dilma-rousseff', 'pt']);
});

test('collectCategories, collectTags, collectYears e groupTagsByInitial agregam corretamente', () => {
  const posts = [
    { id: 'b', data: { pubDate: '2018-08-16', draft: false, categories: ['protecao-de-dados'], tags: ['gdpr', 'dpo'] } },
    { id: 'a', data: { pubDate: '2019-05-22', draft: false, categories: ['protecao-de-dados', 'direito'], tags: ['gdpr', '1964'] } },
    { id: 'c', data: { pubDate: '2020-01-01', draft: true, categories: ['direito'], tags: ['gdpr'] } },
  ];
  const cats = collectCategories(posts);
  assert.deepEqual(cats.map(c => [c.slug, c.count]), [['protecao-de-dados', 2], ['direito', 1]]);
  const tags = collectTags(posts);
  assert.deepEqual(tags.map(t => [t.slug, t.count]), [['gdpr', 2], ['1964', 1], ['dpo', 1]]);
  const years = collectYears(posts);
  assert.deepEqual(years.map(y => [y.year, y.count]), [['2019', 1], ['2018', 1]]);
  const groups = groupTagsByInitial(tags);
  assert.deepEqual(groups.map(g => [g.key, g.id, g.items.map(i => i.slug)]), [
    ['0-9', 'grupo-0-9', ['1964']],
    ['D', 'grupo-d', ['dpo']],
    ['G', 'grupo-g', ['gdpr']],
  ]);
});
