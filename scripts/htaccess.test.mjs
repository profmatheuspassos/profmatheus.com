import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { FIXED_REDIRECTS, discoverArchiveMetadata, readCsp, renderHtaccess } from './htaccess.mjs';
import { TAG_ALIASES } from '../src/lib/taxonomias.mjs';

async function temporaryBuild(t) {
  const dir = await mkdtemp(join(tmpdir(), 'acervo-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  return dir;
}

async function seedArchiveFixture(dir) {
  for (const year of ['2009', '2010', '2020']) {
    await mkdir(join(dir, year), { recursive: true });
    await writeFile(join(dir, year, 'index.html'), '<h1>Ano</h1>');
  }
  for (const page of [2, 3, 31]) {
    await mkdir(join(dir, 'blog', 'page', String(page)), { recursive: true });
    await writeFile(join(dir, 'blog', 'page', String(page), 'index.html'), '<h1>Página</h1>');
  }
  await mkdir(join(dir, 'category', 'politica'), { recursive: true });
  await writeFile(join(dir, 'category', 'politica', 'index.html'), '<h1>Política</h1>');
  await mkdir(join(dir, 'tag', 'gdpr'), { recursive: true });
  await writeFile(join(dir, 'tag', 'gdpr', 'index.html'), '<h1>GDPR</h1>');
}

/**
 * Simulador de `RewriteCond` + `RewriteRule` compatível com a sintaxe gerada por `renderHtaccess`.
 * Avalia cada `RewriteRule` na ordem de declaração e suas `RewriteCond` imediatas.
 */
function createRewriteSimulator(htaccess, existingFiles = new Set()) {
  const blocks = [];
  let pendingConds = [];
  for (const rawLine of htaccess.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('RewriteCond ')) {
      pendingConds.push(line.slice('RewriteCond '.length));
      continue;
    }
    if (line.startsWith('RewriteRule ')) {
      const match = line.match(/^RewriteRule\s+(?:"([^"]+)"|(\S+))\s+(?:"([^"]+)"|(\S+))\s+\[([^\]]+)\]$/);
      assert.ok(match, 'RewriteRule não reconhecida: ' + line);
      const pattern = match[1] ?? match[2];
      const target = match[3] ?? match[4];
      const flags = match[5].split(',');
      blocks.push({ conds: pendingConds, pattern, target, flags });
      pendingConds = [];
    }
  }

  return function simulate(rawUrl) {
    const url = new URL(rawUrl);
    const relPath = url.pathname.replace(/^\//, '');
    const query = url.search.replace(/^\?/, '');

    for (const { conds, pattern, target, flags } of blocks) {
      const re = new RegExp(pattern, flags.includes('NC') ? 'i' : '');
      const m = relPath.match(re);
      if (!m) continue;

      let condPassed = true;
      let orGroup = null;
      for (const cond of conds) {
        const isOr = /\s+\[[^\]]*OR[^\]]*\]$/.test(cond);
        const isNc = /\s+\[[^\]]*NC[^\]]*\]$/.test(cond);
        const cleanCond = cond.replace(/\s+\[[^\]]+\]$/, '');
        const [lhs, rhs] = cleanCond.split(/\s+/);
        let result = false;

        if (lhs === '%{HTTPS}') {
          const val = url.protocol === 'https:' ? 'on' : 'off';
          result = rhs === '!=on' ? val !== 'on' : val === rhs;
        } else if (lhs === '%{HTTP_HOST}') {
          const negate = rhs.startsWith('!');
          const expr = new RegExp(negate ? rhs.slice(1) : rhs, isNc ? 'i' : '');
          result = negate ? !expr.test(url.host) : expr.test(url.host);
        } else if (lhs === '%{QUERY_STRING}') {
          result = new RegExp(rhs, isNc ? 'i' : '').test(query);
        } else if (lhs.startsWith('%{DOCUMENT_ROOT}') && rhs === '-f') {
          const resolved = lhs
            .replace('%{DOCUMENT_ROOT}', '')
            .replace(/\$(\d+)/g, (_, i) => m[Number(i)] ?? '');
          result = existingFiles.has(resolved);
        } else {
          throw new Error('RewriteCond não suportada no simulador: ' + cond);
        }

        if (isOr) {
          orGroup = (orGroup ?? false) || result;
        } else if (orGroup !== null) {
          const groupResult = orGroup || result;
          orGroup = null;
          if (!groupResult) { condPassed = false; break; }
        } else if (!result) {
          condPassed = false;
          break;
        }
      }
      if (!condPassed) continue;

      if (flags.includes('G')) return { status: 410 };
      if (flags.includes('R=404')) return { status: 404 };
      if (flags.includes('R=301')) {
        let dest = target
          .replace('%{REQUEST_URI}', url.pathname)
          .replace(/\$(\d+)/g, (_, i) => m[Number(i)] ?? '');
        if (query && !flags.includes('QSD')) dest += '?' + query;
        return { status: 301, location: dest };
      }
    }
    return { status: 200 };
  };
}

test('HTTP e www usam o destino fixo em HTTPS com o caminho e a consulta originais', async t => {
  const rules = await renderHtaccess(await temporaryBuild(t));
  const canonical = [
    'RewriteCond %{HTTPS} !=on [OR]',
    'RewriteCond %{HTTP_HOST} !^profmatheus\\.com$ [NC]',
    'RewriteRule ^ https://profmatheus.com%{REQUEST_URI} [R=301,L,NE]',
  ];
  assert.ok(rules.includes(canonical.join('\n')));
  const sim = createRewriteSimulator(rules);
  const path = '/2009/06/16/texto/?ref=a%20b&id=2';
  for (const [origin, shouldRedirect] of [
    ['http://profmatheus.com', true], ['http://www.profmatheus.com', true],
    ['https://www.profmatheus.com', true], ['https://profmatheus.com', false],
  ]) {
    const res = sim(origin + path);
    if (shouldRedirect) {
      assert.deepEqual(res, { status: 301, location: 'https://profmatheus.com' + path });
    } else {
      assert.deepEqual(res, { status: 200 });
    }
  }
});

test('HSTS de um ano só em HTTPS, proteção de arquivos, MIME XML/RSS e revalidação', async t => {
  const rules = await renderHtaccess(await temporaryBuild(t));
  assert.ok(rules.includes(`Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on'"`));
  assert.doesNotMatch(rules, /includeSubDomains|preload|unsafe-inline|'unsafe-eval'/i);
  for (const line of [
    'Options -Indexes', 'ErrorDocument 404 /404.html', 'AddType application/wasm .wasm',
    'AddType application/rss+xml .xml', 'AddCharset utf-8 .xml', 'ForceType application/xml',
    'AddType application/pdf .pdf',
    'X-Frame-Options "DENY"', 'X-Content-Type-Options "nosniff"',
    'Referrer-Policy "strict-origin-when-cross-origin"',
    'Permissions-Policy "camera=(), microphone=(), geolocation=()"',
    'Cross-Origin-Opener-Policy "same-origin"',
    'Cross-Origin-Resource-Policy "same-origin"',
  ]) assert.ok(rules.includes(line), 'Diretiva ausente: ' + line);
  const pattern = new RegExp(rules.match(/^RewriteRule "([^"]+)" - \[R=404,L\]/m)[1]);
  assert.ok(pattern.test('.git/config') && pattern.test('pasta/.arquivo'));
  assert.ok(!pattern.test('.well-known/arquivo'));
  const cache = [...rules.matchAll(/<FilesMatch "([^"]+)">\s+Header set Cache-Control "([^"]+)"/g)];
  const policy = file => cache.filter(([, exp]) => new RegExp(exp).test(file)).at(-1)?.[2];
  for (const file of ['index.html', 'rss.xml', 'sitemap.xml', 'robots.txt', 'pagefind.js', 'pagefind-entry.json', 'wasm.pt-br.pagefind']) {
    assert.equal(policy(file), 'no-cache');
  }
  assert.equal(policy('bundle.js'), 'public, max-age=604800');
  for (const file of ['arquivo.pdf', 'imagem.webp', 'animado.gif', 'modelo.docx', 'aula.pptx']) {
    assert.equal(policy(file), 'public, max-age=86400');
  }
});

test('derivação dinâmica descobre anos e páginas do blog e gera regras sem saltos duplos nem 301 para 404', async t => {
  const dir = await temporaryBuild(t);
  await seedArchiveFixture(dir);
  const meta = await discoverArchiveMetadata(dir);
  assert.deepEqual(meta.years, ['2009', '2010', '2020']);
  assert.deepEqual(meta.blogPages, [2, 3, 31]);

  const rules = await renderHtaccess(dir);
  const existing = new Set(['/category/politica/index.html', '/tag/gdpr/index.html']);
  const sim = createRewriteSimulator(rules, existing);

  // 410 Gone em feeds de comentários (inclusive com sufixo rss2/atom/rdf e via http/www)
  for (const url of [
    'https://profmatheus.com/comments/feed/',
    'http://www.profmatheus.com/comments/feed/rss2',
    'https://profmatheus.com/2020/03/18/quarentena-de-estudos/feed/',
    'https://profmatheus.com/2009/06/16/inicio/feed/atom/',
  ]) {
    assert.deepEqual(sim(url), { status: 410 }, url);
  }
  // Ano fora do acervo não dispara 410
  assert.deepEqual(sim('https://profmatheus.com/2025/01/01/futuro/feed/'), { status: 200 });

  // Feeds gerais, de aliases D3 e de categorias/tags existentes -> 301 em salto único
  for (const url of [
    'http://www.profmatheus.com/feed/',
    'https://profmatheus.com/feed/rss2/',
    'https://profmatheus.com/feed/atom',
    'https://profmatheus.com/feed/rdf/',
    'http://profmatheus.com/category/politica/feed/',
    'https://profmatheus.com/category/politica/feed/rss2',
    'https://profmatheus.com/tag/gdpr/feed/',
    'https://profmatheus.com/tag/rgpd/feed/',
    'https://profmatheus.com/tag/rgpd/feed/atom/',
  ]) {
    assert.deepEqual(sim(url), { status: 301, location: 'https://profmatheus.com/rss.xml' }, url);
  }
  // Feeds de categorias/tags inexistentes não disparam 301 (caem em 404 natural)
  assert.deepEqual(sim('https://profmatheus.com/category/inexistente/feed/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/tag/inexistente/feed/'), { status: 200 });

  // Busca legada na raiz descarta query string; não afeta /listapd/?p=subscribe
  assert.deepEqual(
    sim('http://profmatheus.com/?s=maquiavel&submit=Ir'),
    { status: 301, location: 'https://profmatheus.com/buscar/' },
  );
  assert.deepEqual(sim('https://profmatheus.com/listapd/?p=subscribe&id=1'), { status: 200 });

  // Regras fixas (_wp_old_slug, _wp_old_date, 4 atalhos) com e sem barra final e via http/www
  for (const { from, to } of FIXED_REDIRECTS) {
    assert.deepEqual(sim('http://www.profmatheus.com' + from), { status: 301, location: 'https://profmatheus.com' + to });
    assert.deepEqual(sim('https://profmatheus.com' + from.slice(0, -1)), { status: 301, location: 'https://profmatheus.com' + to });
    assert.deepEqual(sim('https://profmatheus.com' + to), { status: 200 });
  }

  // Todos os 57 aliases D3 (direto e com /page/N/ em salto único)
  assert.equal(Object.keys(TAG_ALIASES).length, 57);
  for (const [alias, canonical] of Object.entries(TAG_ALIASES)) {
    const expected = { status: 301, location: `https://profmatheus.com/tag/${canonical}/` };
    assert.deepEqual(sim(`http://www.profmatheus.com/tag/${alias}/`), expected);
    assert.deepEqual(sim(`https://profmatheus.com/tag/${alias}`), expected);
    assert.deepEqual(sim(`https://profmatheus.com/tag/${alias}/page/2/`), expected);
    assert.deepEqual(sim(`https://profmatheus.com/tag/${canonical}/`), { status: 200 });
  }

  // Paginação do blog (1, faixa existente e fora da faixa)
  assert.deepEqual(sim('https://profmatheus.com/page/1/'), { status: 301, location: 'https://profmatheus.com/blog/' });
  assert.deepEqual(sim('https://profmatheus.com/blog/page/1/'), { status: 301, location: 'https://profmatheus.com/blog/' });
  assert.deepEqual(sim('http://profmatheus.com/page/2/'), { status: 301, location: 'https://profmatheus.com/blog/page/2/' });
  assert.deepEqual(sim('https://profmatheus.com/page/31'), { status: 301, location: 'https://profmatheus.com/blog/page/31/' });
  assert.deepEqual(sim('https://profmatheus.com/page/0/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/page/4/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/page/32/'), { status: 200 });

  // Paginação de categorias/tags existentes vs. inexistentes
  assert.deepEqual(sim('https://profmatheus.com/category/politica/page/2/'), { status: 301, location: 'https://profmatheus.com/category/politica/' });
  assert.deepEqual(sim('https://profmatheus.com/tag/gdpr/page/3/'), { status: 301, location: 'https://profmatheus.com/tag/gdpr/' });
  assert.deepEqual(sim('https://profmatheus.com/category/nao-existe/page/2/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/tag/nao-existe/page/2/'), { status: 200 });

  // Datas mensais/diárias/anuais paginadas sem capturar posts nem anos inexistentes
  for (const [from, to] of [
    ['/2010/05/', '/2010/'],
    ['/2010/05/12/', '/2010/'],
    ['/2010/05/page/2/', '/2010/'],
    ['/2010/05/12/page/2/', '/2010/'],
    ['/2020/page/2/', '/2020/'],
  ]) {
    assert.deepEqual(sim('https://profmatheus.com' + from), { status: 301, location: 'https://profmatheus.com' + to }, from);
  }
  assert.deepEqual(sim('https://profmatheus.com/2010/05/12/meu-post/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/2020/'), { status: 200 });
  assert.deepEqual(sim('https://profmatheus.com/2025/01/'), { status: 200 });

  // Autor genérico (sem expor login)
  assert.deepEqual(sim('https://profmatheus.com/author/qualquer/'), { status: 301, location: 'https://profmatheus.com/sobre-o-autor/' });
  assert.deepEqual(sim('https://profmatheus.com/author/qualquer/page/2/'), { status: 301, location: 'https://profmatheus.com/sobre-o-autor/' });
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
