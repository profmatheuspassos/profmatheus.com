import assert from 'node:assert/strict';
import { test } from 'node:test';
import domino from '@mixmark-io/domino';
import { validateConfig } from 'astro/config';
import settings from '../astro.config.mjs';
import { substituirImagem } from '../src/lib/markdown.mjs';

const remote = 'https://example.org/a.png?id=1&id=2&si=a%20b#parte';

test('a regra mantém imagens HTTPS da origem e caminhos locais', () => {
  for (const src of ['/figura.png', 'foto.jpg', 'https://profmatheus.com/a.png']) {
    assert.equal(substituirImagem(src, 'Foto', false), undefined);
  }
});

test('a regra mantém o endereço remoto original e evita links aninhados', () => {
  for (const src of [remote, '//example.org/a', 'http://example.org/b']) {
    const link = substituirImagem(src, 'Foto', false);
    assert.equal(link.tagName, 'a');
    assert.equal(link.properties.href, src);
    assert.deepEqual(link.children, [{ type: 'text', value: 'Foto' }]);
    assert.deepEqual(substituirImagem(src, 'Foto', true), link.children[0]);
  }
});

test('a regra usa texto para fontes ausentes, inválidas ou de protocolo não permitido', () => {
  for (const src of [undefined, '', 'https://[', 'javascript:void(0)', 'data:image/png;base64,AA==']) {
    assert.deepEqual(substituirImagem(src, '', false), { type: 'text', value: 'Imagem externa' });
  }
});

// Usa o processador resolvido pelo Astro e a integração registrada no projeto.
const config = await validateConfig(settings, '.', 'build');
const processor = config.markdown.processor;
assert.equal(processor.name, 'satteri');
const integration = config.integrations.find(item => item.name === 'acervo-markdown');
await integration.hooks['astro:config:setup']({ config });
const renderer = await processor.createRenderer(config.markdown);

async function render(markdown) {
  const { code } = await renderer.render(markdown);
  return domino.createDocument(code).body;
}

test('Sätteri preserva links históricos, consultas repetidas, codificação e âncoras', async () => {
  for (const href of ['http://example.org/a?id=1&id=2&si=a%20b#parte', 'https://example.org/?ref=livro',
    '//example.org/?utm_medium=arquivo', '/pai/filha/#nota']) {
    const body = await render('[Texto](' + href + ')');
    assert.equal(body.querySelector('a').getAttribute('href'), href);
  }
  const body = await render('<a href="#seção">Texto</a>');
  assert.equal(body.querySelector('a').getAttribute('href'), '#seção');
});

test('Sätteri mantém a imagem Markdown local e converte a remota em link', async () => {
  const body = await render('![Local](/figura.png) ![Foto](' + remote + ')');
  assert.equal(body.querySelectorAll('img').length, 1);
  assert.equal(body.querySelector('img').getAttribute('src'), '/figura.png');
  assert.equal(body.querySelector('a').getAttribute('href'), remote);
  assert.equal(body.querySelector('a').textContent, 'Foto');
});

test('Sätteri mantém o destino do link Markdown que envolve uma imagem remota', async () => {
  const body = await render('[![Foto](' + remote + ')](/texto/)');
  assert.equal(body.querySelectorAll('img').length, 0);
  assert.equal(body.querySelectorAll('a').length, 1);
  assert.equal(body.querySelector('a').getAttribute('href'), '/texto/');
  assert.equal(body.querySelector('a').textContent, 'Foto');
});

test('Sätteri substitui protocolos inadequados por texto em Markdown e HTML bruto', async () => {
  for (const source of ['![Foto](javascript:void(0))', '<img src="javascript:void(0)" alt="Foto">']) {
    const body = await render(source);
    assert.equal(body.querySelectorAll('img, a').length, 0);
    assert.equal(body.textContent.trim(), 'Foto');
  }
});

test('HTML bruto em bloco mantém a imagem local e converte a remota com entidades', async () => {
  const body = await render('<p><img src="/local.jpg" alt="Local"> ' +
    '<img src="https://example.org/a.png?id=1&amp;id=2&amp;si=a%20b#parte" alt="Foto"></p>');
  assert.equal(body.querySelectorAll('img').length, 1);
  assert.equal(body.querySelector('img').getAttribute('src'), '/local.jpg');
  assert.equal(body.querySelector('a').getAttribute('href'), remote);
  assert.equal(body.querySelector('a').textContent, 'Foto');
});

test('HTML bruto inline preserva o link original da imagem e o texto alternativo', async () => {
  const body = await render('Veja <a href="/post/#foto"><img src="//example.org/a" alt="Foto"></a>.');
  assert.equal(body.querySelectorAll('img').length, 0);
  assert.equal(body.querySelectorAll('a').length, 1);
  assert.equal(body.querySelector('a').getAttribute('href'), '/post/#foto');
  assert.equal(body.querySelector('a').textContent, 'Foto');
});

test('uploads legados viram links mesmo na origem, sem afetar imagens novas', async () => {
  for (const prefix of ['', 'https://profmatheus.com', '//profmatheus.com']) {
    const src = prefix + '/wp-content/uploads/2019/foto.png?x=1#capa';
    for (const input of ['![Foto](' + src + ')', '<img src="' + src + '" alt="Foto">']) {
      const body = await render(input);
      assert.equal(body.querySelectorAll('img').length, 0);
      assert.equal(body.querySelector('a').getAttribute('href'), src);
    }
  }
  assert.equal(substituirImagem('/wp-content/uploads-novos/a.png', 'Foto', false), undefined);
});
