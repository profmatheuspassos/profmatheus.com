import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  POSTS_PER_PAGE,
  blogPageCount,
  blogPageRoute,
  collectionPaths,
  editorialPaths,
  formatDate,
  published,
} from '../src/lib/editorial.mjs';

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

test('paginação do blog usa 25 posts por página e não duplica página 1', () => {
  assert.equal(POSTS_PER_PAGE, 25);
  assert.equal(blogPageCount(0), 1);
  assert.equal(blogPageCount(25), 1);
  assert.equal(blogPageCount(26), 2);
  assert.equal(blogPageCount(773), 31);
  assert.equal(blogPageRoute(1), '/blog/');
  assert.equal(blogPageRoute(2), '/blog/page/2/');
  assert.throws(() => blogPageRoute(0));
});

test('as coleções reservadas não criam caminhos estáticos', async () => {
  assert.deepEqual(await collectionPaths(() => assert.fail('Coleção ainda vazia'), () => true), {
    postPaths: [], pagePaths: [],
  });
});

test('parâmetros preservam o dia, hierarquia e vizinhos cronológicos prev (mais antigo) / next (mais recente)', () => {
  const older = { id: 'old', data: { pubDate: '2018-01-01', slug: 'antigo', draft: false } };
  const newer = { id: 'new', data: { pubDate: '2020-01-01', slug: 'recente', draft: false } };
  const child = page('/pai/filha/');
  const paths = editorialPaths([older, post, newer], [page('/'), child]);
  assert.equal(paths.postPaths.length, 3);
  // índice 0: mais recente (newer) -> prev=post, next=null
  assert.equal(paths.postPaths[0].props.entry.id, 'new');
  assert.equal(paths.postPaths[0].props.prev.id, 'a');
  assert.equal(paths.postPaths[0].props.next, null);
  // índice 1: intermediário (post) -> prev=older, next=newer
  assert.equal(paths.postPaths[1].props.entry.id, 'a');
  assert.equal(paths.postPaths[1].props.prev.id, 'old');
  assert.equal(paths.postPaths[1].props.next.id, 'new');
  // índice 2: mais antigo (older) -> prev=null, next=post
  assert.equal(paths.postPaths[2].props.entry.id, 'old');
  assert.equal(paths.postPaths[2].props.prev, null);
  assert.equal(paths.postPaths[2].props.next.id, 'a');

  assert.deepEqual(paths.pagePaths, [{ params: { path: 'pai/filha' }, props: { entry: child } }]);
});

test('recusa colisões entre posts, páginas, taxonomias, anos e rotas reservadas', () => {
  assert.throws(() => editorialPaths([post, post], []), /Colisão/);
  assert.throws(() => editorialPaths([], [page('/'), page('/')]), /Colisão/);
  const taggedPost = {
    ...post,
    data: { ...post.data, categories: ['politica'], tags: ['gdpr'] },
  };
  for (const path of ['/buscar/', '/blog/', '/categorias/', '/tags/', '/404/', '/2019/', '/category/politica/', '/tag/gdpr/', '/2019/12/31/texto/']) {
    assert.throws(() => editorialPaths([taggedPost], [page(path)]), /Colisão/);
  }
});
