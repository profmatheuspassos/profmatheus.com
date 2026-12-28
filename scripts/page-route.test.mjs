import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { archive } from './piloto.mjs';
import { pageRoute } from '../src/lib/page-route.mjs';
import { postRoute } from '../src/lib/post-route.mjs';

test('preserva raiz, página simples e hierarquia com barra final', () => {
  for (const path of ['/', '/pagina/', '/pai/filha/', '/pai/filha/neta/']) {
    assert.equal(pageRoute({ path }), path);
  }
});

test('rejeita caminhos externos, ambíguos ou sem barra final', () => {
  for (const path of ['', '/pai', 'pai/', '//example.org/', '/a//b/', '/../', '/a%2fb/', '/a/?q=1', '/a/#nota']) {
    assert.throws(() => pageRoute({ path }));
  }
});

test('os contratos reproduzem os 810 destinos documentados, sem colisões', async () => {
  const map = await readFile('docs/mapa-urls.md', 'utf8');
  const paths = new Set();
  let posts = 0;
  for (const line of map.split('\n').filter(row => /^\| \d+ \|/.test(row))) {
    const [, id, type, original, target] = line.split('|').map(cell => cell.trim());
    const path = target.slice(1, -1);
    let route;
    if (type === 'post') {
      const [, year, month, day, slug] = path.split('/');
      route = postRoute({ pubDate: [year, month, day].join('-'), slug });
      posts++;
    } else {
      assert.equal(type, 'page');
      route = pageRoute({ path });
      if (route === '/') assert.equal(id, '177212');
    }
    assert.equal(original, '<https://profmatheus.com' + route + '>');
    assert.ok(!paths.has(route));
    paths.add(route);
  }
  assert.ok(paths.has('/'));
  assert.equal(posts, 779);
  assert.equal(paths.size, 810);
});

test('a seleção editorial ocupa apenas a raiz e as rotas publicáveis', () => {
  const routes = new Set([...archive.values()].map(item => item.path));
  assert.equal(routes.size, 797);
  assert.equal(archive.get(177212).path, '/');
  for (const reserved of ['/blog/', '/bem-vindo/', '/artigos/', '/buscar/', '/404.html']) {
    assert.ok(!routes.has(reserved));
  }
});
