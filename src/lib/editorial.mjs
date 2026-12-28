import { readdirSync } from 'node:fs';
import { isLocalDate, postRoute } from './post-route.mjs';
import { pageRoute } from './page-route.mjs';
import { LANGUAGE } from './site.mjs';

export const POSTS_PER_PAGE = 25;

const formato = new Intl.DateTimeFormat(LANGUAGE, { dateStyle: 'long', timeZone: 'UTC' });

/** @param {string} day */
export function formatDate(day) {
  if (!isLocalDate(day)) throw new Error('Data local inválida.');
  return formato.format(new Date(day + 'T00:00:00Z'));
}

/** @param {number} total */
export function blogPageCount(total) {
  return Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
}

/** @param {number} page */
export function blogPageRoute(page) {
  if (!Number.isInteger(page) || page < 1) throw new Error('Número de página inválido.');
  return page === 1 ? '/blog/' : '/blog/page/' + page + '/';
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
 * @template {{ id: string, data: { pubDate: string, slug: string, draft: boolean, categories?: string[], tags?: string[] } }} Post
 * @template {{ id: string, data: { pubDate: string, path: string, draft: boolean } }} Page
 * @param {Post[]} posts
 * @param {Page[]} pages
 */
export function editorialPaths(posts, pages) {
  const paths = new Set([
    '/blog/',
    '/categorias/',
    '/tags/',
    '/buscar/',
    '/404.html',
    '/404/',
  ]);
  function reserve(path) {
    if (paths.has(path)) throw new Error('Colisão de rotas em ' + path);
    paths.add(path);
  }

  const orderedPosts = published(posts);
  const totalPages = blogPageCount(orderedPosts.length);
  for (let p = 2; p <= totalPages; p++) reserve(blogPageRoute(p));

  const years = new Set();
  const categories = new Set();
  const tags = new Set();
  for (const entry of orderedPosts) {
    years.add(entry.data.pubDate.slice(0, 4));
    for (const c of entry.data.categories ?? []) categories.add(c);
    for (const t of entry.data.tags ?? []) tags.add(t);
  }
  for (const year of years) reserve('/' + year + '/');
  for (const c of categories) reserve('/category/' + c + '/');
  for (const t of tags) reserve('/tag/' + t + '/');

  const postPaths = orderedPosts.map((entry, index) => {
    const path = postRoute(entry.data);
    reserve(path);
    const [, ano, mes, dia, slug] = path.split('/');
    // orderedPosts está em ordem decrescente (mais recente no índice 0):
    // prev = cronologicamente mais antigo (publicado antes); next = mais recente (publicado depois).
    const prev = orderedPosts[index + 1] ?? null;
    const next = orderedPosts[index - 1] ?? null;
    return { params: { ano, mes, dia, slug }, props: { entry, prev, next } };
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
