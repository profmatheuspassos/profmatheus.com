import { readdirSync } from 'node:fs';
import { isLocalDate, postRoute } from './post-route.mjs';
import { pageRoute } from './page-route.mjs';
import { LANGUAGE } from './site.mjs';

const formato = new Intl.DateTimeFormat(LANGUAGE, { dateStyle: 'long', timeZone: 'UTC' });

/** @param {string} day */
export function formatDate(day) {
  if (!isLocalDate(day)) throw new Error('Data local inválida.');
  return formato.format(new Date(day + 'T00:00:00Z'));
}

/**
 * @template {{ id: string, data: { pubDate: string, draft: boolean } }} T
 * @param {T[]} entries
 */
export function published(entries) {
  return entries.filter(entry => !entry.data.draft).sort((a, b) =>
    b.data.pubDate.localeCompare(a.data.pubDate) || a.id.localeCompare(b.id));
}

/**
 * @template {{ id: string, data: { pubDate: string, slug: string, draft: boolean } }} Post
 * @template {{ id: string, data: { pubDate: string, path: string, draft: boolean } }} Page
 * @param {Post[]} posts
 * @param {Page[]} pages
 */
export function editorialPaths(posts, pages) {
  const paths = new Set(['/blog/', '/buscar/', '/404.html', '/404/']);
  function reserve(path) {
    if (paths.has(path)) throw new Error('Colisão de rotas em ' + path);
    paths.add(path);
  }

  const postPaths = published(posts).map(entry => {
    const path = postRoute(entry.data);
    reserve(path);
    const [, ano, mes, dia, slug] = path.split('/');
    return { params: { ano, mes, dia, slug }, props: { entry } };
  });
  const pagePaths = [];
  for (const entry of published(pages)) {
    const path = pageRoute(entry.data);
    reserve(path);
    if (path === '/') continue; // index.astro é responsável pela página 177212.
    pagePaths.push({ params: { path: path.slice(1, -1) }, props: { entry } });
  }
  return { postPaths, pagePaths };
}

/** @param {'pages' | 'posts'} name */
export function onlyPlaceholder(name) {
  const files = readdirSync('src/content/' + name);
  return files.length === 1 && files[0] === '.gitkeep';
}

/** @param {typeof import('astro:content').getCollection} getCollection */
export async function collectionPaths(getCollection, empty = onlyPlaceholder) {
  const posts = empty('posts') ? [] : await getCollection('posts');
  const pages = empty('pages') ? [] : await getCollection('pages');
  return editorialPaths(posts, pages);
}
