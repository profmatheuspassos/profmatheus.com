import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import domino from '@mixmark-io/domino';
import { validateConfig } from 'astro/config';
import settings from '../astro.config.mjs';
import { options, apply, convert, plan } from './importar-wordpress.mjs';
import { archive, excluded, pilot } from './piloto.mjs';

// Somente as chaves públicas do inventário identificam o destino. Todo o resto é artificial.
function item(id = 1651, body = '<p>Água &amp; sol</p>', fields = {}) {
  const ref = archive.get(id);
  const values = {
    post_id: id, post_type: ref.type, post_parent: id === 177261 ? 8 : 0,
    post_date: ref.pubDate + ' 23:59:59', post_date_gmt: '2099-01-01 02:59:59',
    post_name: ref.slug, status: 'publish', post_password: '', ...fields,
  };
  return '<item><title><![CDATA[' + ref.title + ']]></title><link>https://profmatheus.com' +
    ref.path + '</link>' + Object.entries(values).map(([k, v]) => '<wp:' + k + '>' + v + '</wp:' + k + '>').join('') +
    '<content:encoded><![CDATA[' + body + ']]></content:encoded>' +
    '<wp:comment><wp:comment_content>NAO_EXPORTAR</wp:comment_content></wp:comment>' +
    '<dc:creator>LOGIN_FICTICIO</dc:creator><wp:postmeta>NAO_EXPORTAR</wp:postmeta>' +
    '<category domain="post_tag" nicename="azul">Cor</category>'.repeat(2) +
    '<category domain="category" nicename="teste">Teste</category></item>';
}
function xml(...items) {
  return '<rss xmlns:wp="http://wordpress.org/export/1.2/" xmlns:dc="urn:dc" xmlns:content="urn:content">' +
    '<channel><wp:wxr_version>1.2</wp:wxr_version><wp:author><wp:author_login>LOGIN_FICTICIO</wp:author_login>' +
    '<wp:author_email>privado@example.invalid</wp:author_email></wp:author>' +
    items.join('') + '</channel></rss>';
}

test('CLI só grava com escolha explícita e IDs únicos do acervo', () => {
  const env = { WP_EXPORT_XML: 'fonte' };
  assert.deepEqual(options([], env), { xml: 'fonte', ids: [], mode: 'dry-run' });
  assert.equal(options(['--xml', 'outra'], env).xml, 'outra');
  assert.equal(options(['--help'], {}).help, true);
  assert.throws(() => options([], {}));
  for (const mode of ['check', 'write']) assert.equal(options(['--' + mode], env).mode, mode);
  for (const id of excluded) assert.throws(() => options(['--ids', String(id)], env));
  for (const args of [['--ids', '8,8'], ['--ids', 'x'], ['--ids', '9999'],
     ['--ids', '8', '--check', '--write'], ['--all']]) assert.throws(() => options(args, env));
});

test('erros da CLI omitem opções e caminhos privados', () => {
  const result = spawnSync(process.execPath, ['scripts/importar-wordpress.mjs', '--xml', 'NAO_EXPORTAR']);
  assert.equal(result.status, 1);
  assert.doesNotMatch(result.stderr.toString(), /NAO_EXPORTAR/);
});

test('rejeita XML truncado, versão inesperada, DOCTYPE e entidades externas', () => {
  for (const input of [xml(item()).slice(0, -6), xml(item()).replace('>1.2<', '>1.0<'),
    '<!DOCTYPE rss SYSTEM "https://example.invalid/x">' + xml(item()),
    '<!ENTITY teste SYSTEM "file:///inexistente">' + xml(item())]) {
    assert.throws(() => plan(input, [1651]));
  }
});

test('apenas posts e páginas publicados sem senha, sem metadados ou comentários', () => {
  for (const fields of [{ status: 'draft' }, { status: 'private' }, { post_password: 'x' },
    { post_type: 'attachment' }, { post_type: 'nav_menu_item' }]) {
    const source = xml(item(), item(8, 'NAO_EXPORTAR', fields));
    const { eligible, files } = plan(source, [1651]);
    assert.equal(eligible, 1);
    assert.doesNotMatch(files[0].text, /NAO_EXPORTAR|LOGIN_FICTICIO|privado@/);
    assert.throws(() => plan(source, [8]));
  }
});

test('recusa corpo vazio e indícios de cadastro ou dados pessoais no conteúdo', () => {
  for (const body of [' ', 'LOGIN_FICTICIO', 'contato@example.invalid', '000.000.000-00',
    'privado&#64;example.invalid']) assert.throws(() => plan(xml(item(1651, body)), [1651]));
});

test('datas civis, viradas, ano bissexto, título literal, taxonomias e slug numérico', () => {
  for (const id of [1661, 2212, 2942, 163698, 3424]) {
    const { file, text } = plan(xml(item(id)), [id]).files[0];
    const { title, pubDate, slug } = pilot.get(id);
    assert.equal(file, 'posts/' + pubDate + '-' + slug + '.md');
    assert.ok(text.includes(title) && text.includes('pubDate: "' + pubDate + '"'));
    assert.equal(text.match(/azul/g).length, 1);
    assert.match(text, /teste/);
    assert.match(text, /Água &amp; sol/);
  }
  for (const fields of [{ post_date: '2021-02-29' }, { post_name: '../x' }, { post_name: 'alterado' }]) {
    assert.throws(() => plan(xml(item(1651, 'Texto', fields)), [1651]));
  }
});

test('reconstrói a hierarquia, rejeita pai ausente, ciclos, colisões e IDs repetidos', () => {
  const source = xml(item(8), item(177261));
  assert.equal(plan(source, [177261]).files[0].file, 'pages/sobre-o-autor/cursos.md');
  assert.throws(() => plan(xml(item(177261)), [177261]), /Pai/);
  assert.throws(() => plan(xml(item(8, 'x', { post_parent: 8 })), [8]), /ciclo/);
  assert.throws(() => plan(xml(item(), item()), [1651]), /repetido/);
  assert.throws(() => plan(source, [8, 8]), /Colisão/);
  assert.throws(() => plan(xml(item(8, 'x', { post_name: 'buscar' })), [8]), /Colisão/);
});

test('Gutenberg, mais, citações editoriais, vídeos, enquete e legenda', () => {
  const body = convert('<!-- wp:paragraph --><p>[AI] [1] [PROT-DADOS]</p><!-- /wp:paragraph -->' +
    '<!--more Leia--><p>[youtube=https://example.org/a?x=1&x=2]</p>' +
    '[embed]https://example.org/b[/embed] [wpvideo ABC] [polldaddy poll=23]' +
    '[caption caption="Texto"]<img src="/foto.png" alt="Foto">[/caption]');
  for (const s of ['[AI]', '[1]', '[PROT-DADOS]', 'a?x=1&x=2', 'example.org/b',
    'ABC', '23', '<figcaption>Texto</figcaption>']) assert.ok(body.replaceAll('\\', '').includes(s), s);
  assert.doesNotMatch(body, /<!--|\[(youtube|wpvideo|embed|caption|polldaddy)/);
});

test('descarta formulários, campos, slider e configurações de plugins', () => {
  const body = convert('Antes [contact-form to="NAO_EXPORTAR"][contact-field label="x"][/contact-form]' +
    '[metaslider id="42"]<!-- wp:jetpack/contact-form {"to":"NAO_EXPORTAR"} -->' +
    '<p>NAO_EXPORTAR</p><!-- /wp:jetpack/contact-form --><!-- wp:wpforms/form-selector /--> Depois');
  assert.match(body, /Antes\s+Depois/);
  assert.doesNotMatch(body, /NAO_EXPORTAR|metaslider|contact-|wpforms/);
});

test('reconstrói HTML seguro com pré-formatado, tabela e código sintéticos', () => {
  const body = convert('<h1>Texto</h1><table style="color:red"><tr><td onclick="x()">A</td></tr></table>' +
    '<pre>linha 1\n  linha 2</pre><p><code>x + y</code></p><script>NAO_EXPORTAR</script>' +
    '<a href="javascript:alert(1)">Link</a><form>NAO_EXPORTAR</form><img src="data:x" alt="Foto">');
  assert.match(body, /## Texto/);
  assert.match(body, /<td>A<\/td>/);
  assert.match(body, /linha 1\n  linha 2/);
  assert.match(body, /x \+ y/);
  assert.doesNotMatch(body, /onclick|style=|javascript:|data:|NAO_EXPORTAR/);
});

test('duas conversões idênticas, simulação sem escrita e proteção de arquivo divergente', t => {
  const root = mkdtempSync(join(tmpdir(), 'piloto-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const { files } = plan(xml(item()), [1651]);
  const dest = join(root, files[0].file);
  apply(files, 'dry-run', root);
  assert.ok(!existsSync(dest));
  assert.throws(() => apply(files, 'check', root));
  apply(files, 'write', root);
  apply(plan(xml(item()), [1651]).files, 'check', root);
  writeFileSync(dest, 'outro');
  for (const mode of ['check', 'write']) assert.throws(() => apply(files, mode, root));
});

test('Sätteri real neutraliza imagens e conserva links sem executar HTML disfarçado', async () => {
  const config = await validateConfig(settings, '.', 'build');
  await config.integrations.find(i => i.name === 'acervo-markdown').hooks['astro:config:setup']({ config });
  const renderer = await config.markdown.processor.createRenderer(config.markdown);
  const markdown = convert('<p>&lt;script&gt; &lt;img src=x&gt;</p>' +
    '<a href="https://example.org/a?x=1&amp;x=2#fim"><img src="https://example.org/i" alt="Foto"></a>' +
    '<img src="/wp-content/uploads/i.jpg" alt="Capa"><iframe src="https://example.org/form"></iframe>');
  const doc = domino.createDocument((await renderer.render(markdown)).code);
  assert.equal(doc.querySelectorAll('script,img,iframe,a a').length, 0);
  assert.deepEqual(Array.from(doc.querySelectorAll('a')).map(a => a.getAttribute('href')),
    ['https://example.org/a?x=1&x=2#fim', '/wp-content/uploads/i.jpg', 'https://example.org/form']);
});

test('editor clássico mantém parágrafos implícitos ao redor de marcação inline', () => {
  assert.equal(convert('Um <em>texto</em>.\n\nOutro.\n\n<strong>Fim.</strong>'), 'Um _texto_.\n\nOutro.\n\n**Fim.**');
});

test('o lote integral exige inventário completo e preserva a página inicial literal', () => {
  assert.throws(() => plan(xml(item()), []), /integral/);
  const home = plan(xml(item(177212, 'Início [metaslider id="42"]')), [177212]).files[0];
  assert.equal(home.file, 'pages/bem-vindo.md');
  assert.match(home.text, /path: "\/"/);
  assert.doesNotMatch(home.body, /metaslider/);
  assert.ok(archive.get(146055).title.startsWith('['));
  assert.equal(archive.size, 796);
});

test('campos descartados não deixam avisos órfãos; texto editorial pode conter marca neutra', () => {
  const block = '<form><p>Remetente: pessoa@example.invalid</p></form>';
  assert.equal(convert('Antes.' + block + 'Depois.', 177269).includes('removido'), false);
  assert.ok(convert(block + 'Texto: pessoa@example.invalid', 177269).includes('removido'));
  const html = '<h3><em>Formulário para contato</em></h3><!-- wp:jetpack/contact-form -->' +
    '<!-- wp:wpforms/form-selector --><p>DESCARTAR</p><!-- /wp:wpforms/form-selector -->' +
    '<!-- /wp:jetpack/contact-form -->Texto [wpforms id="123"] restante.';
  const body = convert(html, 177273);
  assert.doesNotMatch(body, /DESCARTAR|wpforms|Formulário para contato/);
  assert.equal(body.match(/sem formulário ativo|não possui formulário ativo/g).length, 1);
});

test('créditos preservam atribuição e frase anterior; códigos dependem da lista', () => {
  const credit = convert('<p>Autoria: Pessoa.</p><p>Frase anterior. Local: endereço sintético, CEP 00000-000.</p>' +
    '<a href="mailto:pessoa@example.invalid">pessoa@example.invalid</a>', 2305);
  assert.match(credit, /Pessoa/);
  assert.match(credit, /Frase anterior/);
  assert.doesNotMatch(credit, /example|00000|sintético/);
  const entry = '<li>Resultado: <strong>00000</strong></li>';
  const rule = '<li><em>Por exemplo, se seu CPF for 000.000.000-00, use 00000.</em></li>';
  const body = convert('<ul>' + entry.repeat(6) + rule + '</ul>', 183319);
  assert.equal(body.match(/código removido/g).length, 6);
  assert.match(body, /000\.000\.000-00/);
  assert.throws(() => convert('<ul>' + entry + rule + '</ul>', 183319));
});

test('referência numérica de legenda não recupera anexos e âncoras duplicadas conservam o texto', () => {
  const body = convert('[caption id="attachment_123"]<img src="/wp-content/uploads/item.png">Legenda[/caption]', 163621);
  assert.match(body, /uploads\/item\.png/);
  assert.doesNotMatch(body, /attachment_/);
  const anchors = convert('<a href="#local" id="local">Um</a><a href="#local" name="local">Dois</a>', 177174);
  assert.equal((anchors.match(/id="local"/g) ?? []).length, 1);
  assert.match(anchors, /Dois/);
  assert.match(convert('@referencia', 2473), /@referencia/);
});

test('conferência integral recusa arquivo excedente', t => {
  const root = mkdtempSync(join(tmpdir(), 'acervo-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, 'extra.md'), 'Texto.');
  assert.throws(() => apply([], 'check', root, true), /excedente/);
});
