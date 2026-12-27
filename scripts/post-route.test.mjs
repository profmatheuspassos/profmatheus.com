import assert from 'node:assert/strict';
import { test } from 'node:test';
import { postRoute } from '../src/lib/post-route.mjs';

test('preserva o dia local inclusive nas viradas de mês e de ano', () => {
  for (const pubDate of ['2009-06-16', '2012-02-29', '2018-03-31', '2019-12-31', '2020-01-01']) {
    const slug = 'titulo-original-2';
    assert.equal(postRoute({ pubDate, slug }), '/' + pubDate.split('-').join('/') + '/' + slug + '/');
  }
});

test('rejeita data impossível, horário UTC ou slug com separador', () => {
  for (const pubDate of ['2021-02-29', '2020-13-01', '2020-01-01T00:00:00Z', '01/01/2020']) {
    assert.throws(() => postRoute({ pubDate, slug: 'texto' }));
  }
  for (const slug of ['', '.', '..', 'a/b', 'a%2fb', 'a?b', 'a#b']) {
    assert.throws(() => postRoute({ pubDate: '2009-06-16', slug }));
  }
});
