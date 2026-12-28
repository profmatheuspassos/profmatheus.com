import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';
import { normalizeTags, TAG_ALIASES } from '../src/lib/taxonomias.mjs';

const POSTS_DIR = 'src/content/posts';
const checkOnly = process.argv.includes('--check');

function renderTagsBlock(tags) {
  if (tags.length === 0) return 'tags: []';
  return 'tags:\n' + tags.map(tag => '  - ' + JSON.stringify(tag)).join('\n');
}

const entries = (await readdir(POSTS_DIR)).filter(name => name.endsWith('.md')).sort();
let modified = 0;
let dedups = 0;
let replacements = 0;

for (const name of entries) {
  const file = join(POSTS_DIR, name);
  const raw = await readFile(file, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error('Frontmatter ausente em ' + file);
  const [, fmRaw, body] = match;
  const data = parse(fmRaw);
  const original = Array.isArray(data.tags) ? data.tags : [];
  if (original.length === 0) continue;

  const normalized = normalizeTags(original);
  const same = normalized.length === original.length &&
    normalized.every((value, index) => value === original[index]);
  if (same) continue;

  for (const tag of original) {
    if (Object.hasOwn(TAG_ALIASES, tag)) replacements++;
  }
  dedups += original.length - normalized.length;
  modified++;

  if (!checkOnly) {
    const tagBlockRe = /^tags:\n(?:  - .*\n?)*/m;
    if (!tagBlockRe.test(fmRaw)) throw new Error('Bloco tags não encontrado em ' + file);
    const nextFm = fmRaw.replace(tagBlockRe, renderTagsBlock(normalized) + '\n').replace(/\n+$/, '');
    await writeFile(file, `---\n${nextFm}\n---\n${body}`, 'utf8');
  }
}

console.log(JSON.stringify({
  mode: checkOnly ? 'check' : 'write',
  postsScanned: entries.length,
  postsModified: modified,
  aliasReplacements: replacements,
  deduplicatedEntries: dedups,
}));

if (checkOnly && modified > 0) process.exit(1);
