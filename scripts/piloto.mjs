import { readFileSync } from 'node:fs';
import { SITE_URL } from '../src/lib/site.mjs';

// A referência independente do XML e da saída gerada é o inventário da Sessão 0.
const ids = [8, 177261, 183315, 1651, 1661, 2212, 2644, 2942, 163698, 3407, 3424, 177581, 177639, 180665];
const inventory = readFileSync(new URL('../docs/inventario-wordpress.md', import.meta.url), 'utf8');
export const pilot = new Map();
for (const line of inventory.split('\n')) {
  if (!/^\| \d+ \| (post|page) \|/.test(line)) continue;
  const [, key, type, pubDate, title, slug, link] = line.split('|').map(s => s.trim());
  const id = Number(key);
  if (!ids.includes(id)) continue;
  const path = new URL(link.slice(1, -1)).pathname;
  if (pilot.has(id) || link !== '<' + SITE_URL + path + '>') throw new Error('Inventário inconsistente.');
  pilot.set(id, { type, pubDate, title, slug, path });
}
if (pilot.size !== ids.length) throw new Error('Piloto incompleto no inventário.');
