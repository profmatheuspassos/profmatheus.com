import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import domino from '@mixmark-io/domino';
import { SITE_URL } from '../src/lib/site.mjs';

export function readCsp(htaccess) {
  const policies = [...htaccess.matchAll(/^Header always set Content-Security-Policy "([^"]+)"$/gm)];
  if (policies.length !== 1) throw new Error('Esperada uma única CSP.');
  return policies[0][1];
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

export async function renderHtaccess(dist) {
  const host = new URL(SITE_URL).host.replaceAll('.', '\\.');
  const csp = await contentPolicy(dist);
  return String.raw`# Gerado pelo build de profmatheus.com.
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8
AddType text/plain .txt
AddType font/woff2 .woff2
AddType application/wasm .wasm
AddType image/avif .avif
AddType image/webp .webp
AddType image/gif .gif
AddType application/vnd.openxmlformats-officedocument.wordprocessingml.document .docx
AddType application/vnd.openxmlformats-officedocument.presentationml.presentation .pptx

RewriteEngine On
RewriteRule "(^|/)\.(?!well-known(/|$))" - [R=404,L]

# HTTP e www chegam ao HTTPS canônico em um único salto.
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^${host}$ [NC]
RewriteRule ^ ${SITE_URL}%{REQUEST_URI} [R=301,L,NE]

Header always set Strict-Transport-Security "max-age=31536000" "expr=%{HTTPS} == 'on'"
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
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
