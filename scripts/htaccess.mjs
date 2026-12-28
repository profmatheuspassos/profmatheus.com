import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import domino from '@mixmark-io/domino';
import { RSS_PATH, SITE_URL } from '../src/lib/site.mjs';
import { TAG_ALIASES } from '../src/lib/taxonomias.mjs';

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const safeSlug = /^[a-z0-9-]+$/;

export const FIXED_REDIRECTS = Object.freeze([
  // _wp_old_slug (post 177425) e _wp_old_date (post 178866)
  { from: '/2017/05/11/os-aparelhos-ideologicos-estado-2/', to: '/2017/05/11/os-aparelhos-ideologicos-do-estado-2/' },
  { from: '/2018/09/28/sorteio-dos-40-mil-inscritos-no-canal/', to: '/2018/09/27/sorteio-dos-40-mil-inscritos-no-canal/' },
  // Atalhos internos históricos com destino equivalente publicado (S6-4A e S7-3A)
  { from: '/livros/', to: '/sobre-o-autor/livros/' },
  { from: '/cursos/', to: '/sobre-o-autor/cursos/' },
  { from: '/inscreva-se/', to: '/inscreva-se-em-nossa-lista/' },
  { from: '/termos-de-uso-dos-comentarios/', to: '/termos-de-uso-do-site/' },
  { from: '/politica-de-privacidade/', to: '/aviso-de-privacidade-geral/' },
]);

export function readCsp(htaccess) {
  const policies = [...htaccess.matchAll(/^Header always set Content-Security-Policy "([^"]+)"$/gm)];
  if (policies.length !== 1) throw new Error('Esperada uma única CSP.');
  return policies[0][1];
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

/**
 * Descobre dinamicamente em `dist/` os anos publicados e as páginas numeradas do blog (`>= 2`).
 * @param {string} dist
 */
export async function discoverArchiveMetadata(dist) {
  const years = [];
  const topEntries = await readdir(dist, { withFileTypes: true });
  for (const entry of topEntries) {
    if (entry.isDirectory() && /^\d{4}$/.test(entry.name)) {
      if (await isFile(join(dist, entry.name, 'index.html'))) {
        years.push(entry.name);
      }
    }
  }
  years.sort();

  const blogPages = [];
  try {
    const pageDir = join(dist, 'blog', 'page');
    const pageEntries = await readdir(pageDir, { withFileTypes: true });
    for (const entry of pageEntries) {
      if (entry.isDirectory() && /^[1-9]\d*$/.test(entry.name)) {
        const num = Number(entry.name);
        if (num >= 2 && await isFile(join(pageDir, entry.name, 'index.html'))) {
          blogPages.push(num);
        }
      }
    }
  } catch {
    // Diretório dist/blog/page ausente em builds sintéticos vazios.
  }
  blogPages.sort((a, b) => a - b);

  return { years, blogPages };
}

async function contentPolicy(dist) {
  const scripts = new Set();
  const styles = new Set();
  for (const file of await readdir(dist, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const doc = domino.createDocument(await readFile(join(dist, file), 'utf8'));
    for (const node of doc.querySelectorAll('script:not([src]), style')) {
      const digest = createHash('sha256').update(node.textContent).digest('base64');
      const hashes = node.localName === 'style' ? styles : scripts;
      hashes.add(`'sha256-${digest}'`);
    }
  }
  return [
    "default-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
    "img-src 'self' data:", "font-src 'self'", "media-src 'none'", "connect-src 'self'",
    ["script-src 'self' 'wasm-unsafe-eval'", ...[...scripts].sort()].join(' '),
    ["style-src 'self'", ...[...styles].sort()].join(' '),
  ].join('; ');
}

function buildTagAliasEntries() {
  return Object.entries(TAG_ALIASES)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([alias, canonical]) => {
      if (!safeSlug.test(alias) || !safeSlug.test(canonical) || alias === canonical) {
        throw new Error(`Alias de tag inválido: ${alias} -> ${canonical}`);
      }
      return [alias, canonical];
    });
}

function buildRewriteRules({ years, blogPages }) {
  const lines = [];
  const feedTarget = `${SITE_URL}${RSS_PATH}`;
  const aliasEntries = buildTagAliasEntries();
  const yearPattern = years.map(escapeRegex).join('|');
  const pagePattern = blogPages.map(String).join('|');
  const aliasPattern = aliasEntries.map(([alias]) => escapeRegex(alias)).join('|');

  // 1. Dotfiles (exceto .well-known)
  lines.push('RewriteRule "(^|/)\\.(?!well-known(/|$))" - [R=404,L]');
  lines.push('');

  // 2. Feeds de comentários descontinuados (410 Gone)
  lines.push('# Feeds de comentários descontinuados (410 Gone).');
  lines.push('RewriteRule "^comments/feed(?:/(?:rss2|atom|rdf))?/?$" - [G,L,NC]');
  if (yearPattern) {
    lines.push(`RewriteRule "^(?:${yearPattern})/(?:0[1-9]|1[0-2])/(?:0[1-9]|[12][0-9]|3[01])/[^/]+/feed(?:/(?:rss2|atom|rdf))?/?$" - [G,L,NC]`);
  }
  lines.push('');

  // 3. Feeds gerais e de taxonomias (301 em salto único para /rss.xml)
  lines.push('# Feeds gerais e de taxonomias (301 para /rss.xml).');
  lines.push(`RewriteRule "^feed(?:/(?:rss2|atom|rdf))?/?$" "${feedTarget}" [R=301,L,NE,NC]`);
  if (aliasPattern) {
    lines.push(`RewriteRule "^tag/(?:${aliasPattern})/feed(?:/(?:rss2|atom|rdf))?/?$" "${feedTarget}" [R=301,L,NE,NC]`);
  }
  lines.push('RewriteCond %{DOCUMENT_ROOT}/category/$1/index.html -f');
  lines.push(`RewriteRule "^category/([a-z0-9-]+)/feed(?:/(?:rss2|atom|rdf))?/?$" "${feedTarget}" [R=301,L,NE]`);
  lines.push('RewriteCond %{DOCUMENT_ROOT}/tag/$1/index.html -f');
  lines.push(`RewriteRule "^tag/([a-z0-9-]+)/feed(?:/(?:rss2|atom|rdf))?/?$" "${feedTarget}" [R=301,L,NE]`);
  lines.push('');

  // 4. Busca legada na raiz (/?s=... -> /buscar/ sem query string)
  lines.push('# Busca legada na raiz.');
  lines.push('RewriteCond %{QUERY_STRING} (^|&)s= [NC]');
  lines.push(`RewriteRule "^$" "${SITE_URL}/buscar/" [R=301,L,NE,QSD]`);
  lines.push('');

  // 5. Redirecionamentos específicos (_wp_old_slug, _wp_old_date, atalhos e 57 aliases D3)
  lines.push('# Redirecionamentos específicos (aliases históricos, atalhos e 57 aliases D3).');
  for (const { from, to } of FIXED_REDIRECTS) {
    const source = from.slice(1).replace(/\/$/, '');
    lines.push(`RewriteRule "^${escapeRegex(source)}/?$" "${SITE_URL}${to}" [R=301,L,NE]`);
  }
  for (const [alias, canonical] of aliasEntries) {
    lines.push(`RewriteRule "^tag/${escapeRegex(alias)}(?:/page/[1-9][0-9]*)?/?$" "${SITE_URL}/tag/${canonical}/" [R=301,L,NE]`);
  }
  lines.push('');

  // 6. Paginação do blog
  lines.push('# Paginação legada do blog.');
  lines.push(`RewriteRule "^(?:blog/)?page/1/?$" "${SITE_URL}/blog/" [R=301,L,NE]`);
  if (pagePattern) {
    lines.push(`RewriteRule "^page/(${pagePattern})/?$" "${SITE_URL}/blog/page/$1/" [R=301,L,NE]`);
  }
  lines.push('');

  // 7. Paginação de taxonomias existentes
  lines.push('# Paginação legada de categorias e tags existentes.');
  lines.push('RewriteCond %{DOCUMENT_ROOT}/category/$1/index.html -f');
  lines.push(`RewriteRule "^category/([a-z0-9-]+)/page/[1-9][0-9]*/?$" "${SITE_URL}/category/$1/" [R=301,L,NE]`);
  lines.push('RewriteCond %{DOCUMENT_ROOT}/tag/$1/index.html -f');
  lines.push(`RewriteRule "^tag/([a-z0-9-]+)/page/[1-9][0-9]*/?$" "${SITE_URL}/tag/$1/" [R=301,L,NE]`);
  lines.push('');

  // 8. Arquivos anuais paginados, mensais e diários (somente anos publicados em dist/)
  if (yearPattern) {
    lines.push('# Arquivos mensais, diários e anuais paginados (restritos aos anos publicados).');
    lines.push(`RewriteRule "^(${yearPattern})/(?:(?:0[1-9]|1[0-2])(?:/(?:0[1-9]|[12][0-9]|3[01]))?(?:/page/[1-9][0-9]*)?|page/[1-9][0-9]*)/?$" "${SITE_URL}/$1/" [R=301,L,NE]`);
    lines.push('');
  }

  // 9. Arquivos de autor (genérico, sem expor logins administrativos)
  lines.push('# Arquivos de autor.');
  lines.push(`RewriteRule "^author/[^/]+(?:/.*)?$" "${SITE_URL}/sobre-o-autor/" [R=301,L,NE,NC]`);

  return lines.join('\n');
}

export async function renderHtaccess(dist) {
  const host = new URL(SITE_URL).host.replaceAll('.', '\\.');
  const [csp, meta] = await Promise.all([
    contentPolicy(dist),
    discoverArchiveMetadata(dist),
  ]);
  const legacyRules = buildRewriteRules(meta);

  return String.raw`# Gerado pelo build de profmatheus.com.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8
AddType application/rss+xml .xml
AddCharset utf-8 .xml
<Files "sitemap.xml">
  ForceType application/xml
</Files>
AddType text/plain .txt
AddType font/woff2 .woff2
AddType application/wasm .wasm
AddType image/avif .avif
AddType image/webp .webp
AddType image/gif .gif
AddType application/pdf .pdf
AddType application/vnd.openxmlformats-officedocument.wordprocessingml.document .docx
AddType application/vnd.openxmlformats-officedocument.presentationml.presentation .pptx

RewriteEngine On
${legacyRules}

# HTTP e www chegam ao HTTPS canônico em um único salto.
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^${host}$ [NC]
RewriteRule ^ ${SITE_URL}%{REQUEST_URI} [R=301,L,NE]

Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on'"
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Cross-Origin-Opener-Policy "same-origin"
Header always set Cross-Origin-Resource-Policy "same-origin"
Header always set Content-Security-Policy "${csp}"

<FilesMatch "\.(?:html|xml|txt)$">
  Header set Cache-Control "no-cache"
</FilesMatch>
<FilesMatch "\.(?:css|js|mjs|woff2?)$">
  Header set Cache-Control "public, max-age=604800"
</FilesMatch>
<FilesMatch "^(?:pagefind(?:-[a-z-]+)?\.(?:js|css)|pagefind-entry\.json|wasm\.[a-z-]+\.pagefind)$">
  Header set Cache-Control "no-cache"
</FilesMatch>
<FilesMatch "\.(?:avif|gif|ico|jpe?g|png|svg|webp|pdf|docx|pptx)$">
  Header set Cache-Control "public, max-age=86400"
</FilesMatch>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/javascript application/javascript application/xml application/rss+xml image/svg+xml
</IfModule>
`;
}
