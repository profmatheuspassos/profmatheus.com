import { readFileSync } from 'node:fs';
import domino from '@mixmark-io/domino';
import { SITE_URL } from '../src/lib/site.mjs';

export const excluded = new Set([177216, 178788, 181436, 182082, 178487, 177462, 182131, 182795,
  140208, 146122, 3182, 163677, 177178, 2710, 177467]);
export const nativePages = new Map([
  ['/aviso-de-privacidade-geral/', {
    type: 'page',
    pubDate: '2026-12-28',
    title: 'Aviso de Privacidade',
    slug: 'aviso-de-privacidade-geral',
    path: '/aviso-de-privacidade-geral/',
  }],
]);
const pilotIds = [8, 177261, 183315, 1651, 1661, 2212, 2644, 2942, 163698, 3407, 3424, 177581, 177639, 180665];
const inventory = readFileSync(new URL('../docs/inventario-wordpress.md', import.meta.url), 'utf8');
export const catalog = new Map();
for (const line of inventory.split('\n')) {
  if (!/^\| \d+ \| (post|page) \|/.test(line)) continue;
  const [, key, type, pubDate, cell, slug, link] = line.split('|').map(s => s.trim());
  const id = Number(key);
  const path = new URL(link.slice(1, -1)).pathname;
  if (catalog.has(id) || link !== '<' + SITE_URL + path + '>') throw new Error('Inventário inconsistente.');
  const title = domino.createDocument().createElement('textarea');
  title.innerHTML = cell;
  catalog.set(id, { type, pubDate, title: title.textContent, slug, path });
}
export const archive = new Map([...catalog].filter(([id]) => !excluded.has(id)));
export const pilot = new Map([...archive].filter(([id]) => pilotIds.includes(id)));
if (catalog.size !== 810 || archive.size !== 795 || pilot.size !== pilotIds.length) {
  throw new Error('Inventário incompleto.');
}

export function sourceFile({ type, pubDate, slug, path }) {
  if (type === 'post') return 'posts/' + pubDate + '-' + slug + '.md';
  return path === '/' ? 'pages/bem-vindo.md' : 'pages' + path.slice(0, -1) + '.md';
}
