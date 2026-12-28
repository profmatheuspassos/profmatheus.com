import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collectionPaths, editorialPaths, formatDate, published } from '../src/lib/editorial.mjs';

const post = { id: 'a', data: { pubDate: '2019-12-31', slug: 'texto', draft: false } };
const page = path => ({ id: path, data: { pubDate: '2020-01-01', path, draft: false } });

test('exibe o dia original em português, inclusive em viradas e anos bissextos', () => {
  assert.equal(formatDate('2020-01-01'), '1 de janeiro de 2020');
  assert.equal(formatDate('2020-02-29'), '29 de fevereiro de 2020');
  assert.throws(() => formatDate('2019-02-29'));
});

test('publicações têm ordem decrescente de data com desempate por id', () => {
  const recent = { id: 'c', data: { ...post.data, pubDate: '2020-01-01' } };
  const draft = { id: 'd', data: { ...recent.data, draft: true } };
  const input = [{ ...post, id: 'b' }, draft, post, recent];
  assert.deepEqual(published(input).map(entry => entry.id), ['c', 'a', 'b']);
  assert.equal(input[0].id, 'b');
});

test('as coleções reservadas não criam caminhos estáticos', async () => {
  assert.deepEqual(await collectionPaths(() => assert.fail('Coleção ainda vazia'), () => true), {
    postPaths: [], pagePaths: [],
  });
});

test('parâmetros preservam o dia e a hierarquia, sem duplicar a raiz', () => {
  const child = page('/pai/filha/');
  const paths = editorialPaths([post], [page('/'), child]);
  assert.deepEqual(paths.postPaths, [{
    params: { ano: '2019', mes: '12', dia: '31', slug: 'texto' }, props: { entry: post },
  }]);
  assert.deepEqual(paths.pagePaths, [{ params: { path: 'pai/filha' }, props: { entry: child } }]);
});

test('recusa colisões entre posts, páginas e rotas reservadas', () => {
  assert.throws(() => editorialPaths([post, post], []), /Colisão/);
  assert.throws(() => editorialPaths([], [page('/'), page('/')]), /Colisão/);
  for (const path of ['/buscar/', '/blog/', '/404/', '/2019/12/31/texto/']) {
    assert.throws(() => editorialPaths([post], [page(path)]), /Colisão/);
  }
});
