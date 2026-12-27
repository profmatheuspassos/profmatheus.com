import assert from 'node:assert/strict';
import { test } from 'node:test';
import { adaptarMarkdown } from '../src/lib/markdown.mjs';

const image = src => ({ type: 'element', tagName: 'img', properties: { src, alt: 'Ilustração' } });
function transform(...children) {
  const root = { type: 'root', children };
  adaptarMarkdown()(root);
  return root.children;
}

test('preserva links históricos, consultas repetidas, codificação e âncoras', () => {
  for (const href of ['http://example.org/a?id=1&id=2&si=a%20b#parte', 'https://example.org/?ref=livro',
    '//example.org/?utm_medium=arquivo', '/pai/filha/#nota', '#seção']) {
    const link = { type: 'element', tagName: 'a', properties: { href } };
    assert.equal(transform(link)[0].properties.href, href);
  }
});

test('mantém imagem local e converte imagem remota em link com texto alternativo', () => {
  const src = 'https://example.org/figura.png?id=3#parte';
  const [local, remote] = transform(image('/figura.png'), image(src));
  assert.equal(local.properties.src, '/figura.png');
  assert.equal(remote.tagName, 'a');
  assert.equal(remote.properties.href, src);
  assert.equal(remote.children[0].value, 'Ilustração');
});

test('evita links aninhados e descarta protocolos inadequados em imagens', () => {
  const link = { type: 'element', tagName: 'a', properties: { href: '/texto/' },
    children: [image('//example.org/a')] };
  const [outer, invalid] = transform(link, image('javascript:void(0)'));
  assert.equal(outer.children[0].type, 'text');
  assert.equal(outer.properties.href, '/texto/');
  assert.equal(invalid.type, 'text');
});
