import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { renderHtaccess, readCsp } from './htaccess.mjs';

async function temporaryBuild(t) {
  const dir = await mkdtemp(join(tmpdir(), 'acervo-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

test('HTTP e www usam o destino fixo em HTTPS com o caminho e a consulta originais', async t => {
  const rules = await renderHtaccess(await temporaryBuild(t));
  const canonical = [
    'RewriteCond %{HTTPS} !=on [OR]',
    'RewriteCond %{HTTP_HOST} !^profmatheus\\.com$ [NC]',
    'RewriteRule ^ https://profmatheus.com%{REQUEST_URI} [R=301,L,NE]',
  ];
  assert.ok(rules.includes(canonical.join('\n')));
  assert.equal(rules.match(/R=301/g)?.length, 1);
  const host = new RegExp(canonical[1].split(' ')[2].slice(1), 'i');
  for (const [origin, redirect] of [
    ['http://profmatheus.com', true], ['http://www.profmatheus.com', true],
    ['https://www.profmatheus.com', true], ['https://profmatheus.com', false],
  ]) {
    const path = '/2009/06/16/texto/?ref=a%20b&id=2';
    const url = new URL(origin + path);
    const match = url.protocol !== 'https:' || !host.test(url.host);
    assert.equal(match, redirect);
    if (match) {
      const target = canonical[2].split(' ')[2].replace('%{REQUEST_URI}', url.pathname);
      assert.equal(target + url.search, 'https://profmatheus.com' + path);
    }
  }
});

test('HSTS de um ano só em HTTPS, proteção de arquivos, MIME e revalidação', async t => {
  const rules = await renderHtaccess(await temporaryBuild(t));
  assert.ok(rules.includes(`Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on'"`));
  assert.doesNotMatch(rules, /includeSubDomains|preload|unsafe-inline|'unsafe-eval'/i);
  for (const line of ['Options -Indexes', 'ErrorDocument 404 /404.html', 'AddType application/wasm .wasm',
    'X-Frame-Options "DENY"', 'X-Content-Type-Options "nosniff"', 'Referrer-Policy "strict-origin-when-cross-origin"',
    'Permissions-Policy "camera=(), microphone=(), geolocation=()"']) assert.ok(rules.includes(line));
  const pattern = new RegExp(rules.match(/^RewriteRule "([^"]+)" - \[R=404,L\]/m)[1]);
  assert.ok(pattern.test('.git/config') && pattern.test('pasta/.arquivo'));
  assert.ok(!pattern.test('.well-known/arquivo'));
  const cache = [...rules.matchAll(/<FilesMatch "([^"]+)">\s+Header set Cache-Control "([^"]+)"/g)];
  const policy = file => cache.filter(([, exp]) => new RegExp(exp).test(file)).at(-1)?.[2];
  for (const file of ['index.html', 'pagefind.js', 'pagefind-entry.json', 'wasm.pt-br.pagefind']) {
    assert.equal(policy(file), 'no-cache');
  }
  assert.equal(policy('bundle.js'), 'public, max-age=604800');
  for (const file of ['arquivo.pdf', 'imagem.webp', 'animado.gif', 'modelo.docx', 'aula.pptx']) {
    assert.equal(policy(file), 'public, max-age=86400');
  }
  assert.ok(rules.includes('AddType image/webp .webp'));
  assert.ok(rules.includes('AddType application/vnd.openxmlformats-officedocument.wordprocessingml.document .docx'));
  assert.ok(rules.includes('AddType application/vnd.openxmlformats-officedocument.presentationml.presentation .pptx'));
});

test('CSP calcula hashes distintos, deduplica e detecta alteração do HTML', async t => {
  const dir = await temporaryBuild(t);
  const script = 'console.log("texto");';
  const css = 'body { margin: 0; }';
  const hash = value => "'sha256-" + createHash('sha256').update(value).digest('base64') + "'";
  await mkdir(join(dir, 'sub'));
  const file = join(dir, 'sub/index.html');
  await writeFile(file, `<script src="/local.js"></script><script>${script}</script><style>${css}</style><style>${css}</style>`);
  const original = readCsp(await renderHtaccess(dir));
  assert.deepEqual(original.split('; '), [
    "default-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
    "img-src 'self' data:", "font-src 'self'", "media-src 'none'", "connect-src 'self'",
    "script-src 'self' 'wasm-unsafe-eval' " + hash(script), "style-src 'self' " + hash(css),
  ]);
  await writeFile(file, '<script>  ' + script + '</script>');
  const changed = readCsp(await renderHtaccess(dir));
  assert.ok(changed.includes(hash('  ' + script)));
  assert.ok(!changed.includes(hash(script)) && !changed.includes(hash(css)));
  assert.throws(() => readCsp(''));
});

test('CSP autoriza o inicializador de tema só em script-src e preserva as fontes locais', async t => {
  const dir = await temporaryBuild(t);
  const source = await readFile('src/layouts/BaseLayout.astro', 'utf8');
  const [, code] = source.match(/<script is:inline data-iniciar-tema>([^<]+)<\/script>/);
  const hash = "'sha256-" + createHash('sha256').update(code).digest('base64') + "'";
  for (const file of ['index.html', '404.html']) {
    await writeFile(join(dir, file), '<script>' + code + '</script>');
  }
  const lines = readCsp(await renderHtaccess(dir)).split('; ');
  assert.ok(lines.includes("script-src 'self' 'wasm-unsafe-eval' " + hash));
  assert.ok(lines.includes("style-src 'self'"));
  assert.ok(lines.includes("font-src 'self'"));
  assert.ok(lines.includes("form-action 'none'"));
  assert.ok(lines.includes("connect-src 'self'"));
});
