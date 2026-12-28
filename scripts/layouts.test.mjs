import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import domino from '@mixmark-io/domino';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { getViteConfig } from 'astro/config';
import { createServer } from 'vite';
import { ARCHIVE_NOTICE, siteUrl } from '../src/lib/site.mjs';

const aviso = 'Acervo <em>aberto</em> & disponível';

// Cada servidor tem seu próprio grafo de módulos. A transformação só afeta este teste.
async function renderer(t, overrideNotice = undefined) {
  const config = await getViteConfig({
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    plugins: overrideNotice !== undefined ? [{
      name: 'aviso-no-teste',
      enforce: 'pre',
      transform(code, id) {
        if (id === resolve('src/lib/site.mjs')) {
          return code.replace(/export const ARCHIVE_NOTICE = .*?;/,
            'export const ARCHIVE_NOTICE = ' + JSON.stringify(overrideNotice) + ';');
        }
      },
    }] : [],
  })({ command: 'serve', mode: 'test' });
  // O Container renderiza diretamente, sem iniciar o middleware HTTP de astro dev.
  config.plugins = config.plugins.flat(Infinity).filter(plugin => plugin?.name !== 'astro:server');
  const server = await createServer(config);
  t.after(() => server.close());
  const container = await AstroContainer.create();
  return async (file, options = {}, path = '/') => {
    const { default: component } = await server.ssrLoadModule('/src/' + file + '.astro');
    const html = await container.renderToString(component, {
      request: new Request(siteUrl(path)), ...options,
    });
    return domino.createDocument(html);
  };
}

test('rodapé exibe duas colunas de links, o aviso padrão e omite a linha quando o aviso está vazio', async t => {
  assert.equal(ARCHIVE_NOTICE, 'Acervo de textos e publicações — mantido para consulta');
  const renderPadrao = await renderer(t);
  const docPadrao = await renderPadrao('components/site/Rodape');
  assert.equal(docPadrao.querySelectorAll('footer').length, 1);
  assert.equal(docPadrao.querySelectorAll('footer .rodape-coluna').length, 2);
  assert.equal(docPadrao.querySelectorAll('footer nav a').length, 9);
  assert.equal(docPadrao.querySelectorAll('footer [data-aviso]').length, 1);
  assert.equal(docPadrao.querySelector('footer [data-aviso]').textContent, ARCHIVE_NOTICE);

  const renderVazio = await renderer(t, '');
  const docVazio = await renderVazio('components/site/Rodape');
  assert.equal(docVazio.querySelectorAll('footer [data-aviso]').length, 0);
  assert.equal(docVazio.querySelectorAll('footer p').length, 0);
});

test('rodapé exibe o aviso uma única vez como texto escapado', async t => {
  const render = await renderer(t, aviso);
  const doc = await render('layouts/BaseLayout', { props: { title: 'Acervo' } });
  assert.equal(doc.body.textContent.split(aviso).length, 2);
  assert.equal(doc.querySelectorAll('[data-aviso]').length, 1);
  assert.equal(doc.querySelector('footer [data-aviso]').textContent, aviso);
  assert.equal(doc.querySelectorAll('em').length, 0);
});

const data = { title: 'Título integral & acentuação', pubDate: '2012-02-29', draft: false };

for (const [layout, tag, path, extra] of [
  ['PostLayout', 'article', '/2012/02/29/item/', {
    slug: 'item', updatedAt: '2021-01-01', categories: ['direito-constitucional-2'], tags: ['gdpr'],
  }],
  ['PageLayout', 'section', '/sobre-o-autor/livros/', { path: '/sobre-o-autor/livros/' }],
]) {
  test(layout + ' preserva título, canonical, datas, breadcrumb e conteúdo', async t => {
    const render = await renderer(t);
    const props = layout === 'PostLayout' ? {
      data: { ...data, ...extra },
      prev: { id: 'ant', data: { title: 'Post mais antigo', pubDate: '2012-01-01', slug: 'antigo', draft: false } },
      next: { id: 'prox', data: { title: 'Post mais recente', pubDate: '2012-03-01', slug: 'recente', draft: false } },
    } : { data: { ...data, ...extra } };
    const doc = await render('layouts/' + layout, {
      props, slots: { default: 'Texto do slot' },
    }, path);
    const root = doc.querySelector('main > ' + tag + '[data-pagefind-body]');
    assert.equal(doc.querySelectorAll('h1').length, 1);
    assert.equal(root.querySelector('h1[data-pagefind-meta=title]').textContent, data.title);
    assert.equal(root.querySelector('.prose').textContent, 'Texto do slot');
    assert.equal(doc.querySelector('link[rel=canonical]').getAttribute('href'), siteUrl(path));
    const rssLink = doc.querySelectorAll('link[rel=alternate][type="application/rss+xml"]');
    assert.equal(rssLink.length, 1);
    assert.equal(rssLink[0].getAttribute('href'), '/rss.xml');
    const dates = root.querySelectorAll('.data time');
    assert.equal(dates[0].getAttribute('datetime'), data.pubDate);
    assert.equal(dates[0].textContent, '29 de fevereiro de 2012');
    assert.equal(dates.length, extra.updatedAt ? 2 : 1);
    if (extra.updatedAt) assert.equal(dates[1].getAttribute('datetime'), extra.updatedAt);
    assert.equal(doc.querySelectorAll('meta[name=description]').length, 0);
    assert.ok(root.querySelector('nav.trilha'));
    if (layout === 'PostLayout') {
      assert.equal(root.querySelector('.post-categorias a').textContent, 'Direito constitucional');
      assert.equal(root.querySelector('.post-tags a').textContent, 'GDPR');
      assert.equal(root.querySelector('a[rel=prev]').getAttribute('href'), '/2012/01/01/antigo/');
      assert.equal(root.querySelector('a[rel=next]').getAttribute('href'), '/2012/03/01/recente/');
    } else {
      assert.ok(root.querySelector('nav.nav-autor'));
      assert.equal(root.querySelector('nav.nav-autor a[aria-current=page]').getAttribute('href'), path);
    }
  });
}

test('cabeçalho tem marca clicável, 6 links no desktop e menu móvel sem JS via details', async t => {
  const render = await renderer(t);
  const doc = await render('components/site/Cabecalho', {}, '/buscar/');
  assert.equal(doc.querySelector('header a.marca').getAttribute('href'), '/');
  const expected = [
    ['Início', '/'], ['Blog', '/blog/'], ['Categorias', '/categorias/'],
    ['Sobre o autor', '/sobre-o-autor/'], ['Sobre o site', '/sobre-o-site/'], ['Buscar', '/buscar/'],
  ];
  const desktopLinks = [...doc.querySelectorAll('nav.nav-desktop a')];
  const mobileLinks = [...doc.querySelectorAll('details.menu nav a')];
  assert.deepEqual(desktopLinks.map(a => [a.textContent, a.getAttribute('href')]), expected);
  assert.deepEqual(mobileLinks.map(a => [a.textContent, a.getAttribute('href')]), expected);
  assert.equal(doc.querySelectorAll('nav.nav-desktop [aria-current=page]').length, 1);
  assert.equal(doc.querySelector('nav.nav-desktop [aria-current=page]'), desktopLinks[5]);
  assert.ok(doc.querySelector('button[hidden][aria-pressed=false]'));
});

test('lista vazia não gera marcação e cartões exibem só os dados publicados', async t => {
  const render = await renderer(t);
  const list = posts => render('components/editorial/ListaPosts', { props: { posts } });
  assert.equal((await list([])).querySelectorAll('ul,li,article').length, 0);
  const doc = await list([
    { id: 'b', data: { ...data, slug: 'b', description: '' } },
    { id: 'a', data: { ...data, slug: 'a', description: 'Resumo' } },
    { id: 'c', data: { ...data, draft: true } },
  ]);
  const cards = doc.querySelectorAll('ul > li > article');
  assert.equal(cards.length, 2);
  assert.equal(cards[0].querySelector('h2 a').textContent, data.title);
  assert.equal(cards[0].querySelector('a').getAttribute('href'), '/2012/02/29/a/');
  assert.equal(cards[0].querySelector('time').getAttribute('datetime'), data.pubDate);
  assert.equal(cards[0].querySelector('p:last-child').textContent, 'Resumo');
  assert.equal(cards[1].querySelectorAll('p').length, 1);
});
