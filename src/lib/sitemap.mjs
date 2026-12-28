import { published } from './editorial.mjs';
import { pageRoute } from './page-route.mjs';
import { postRoute } from './post-route.mjs';
import { escapeXml } from './rss.mjs';
import { siteUrl } from './site.mjs';
import { collectCategories, collectTags, collectYears } from './taxonomias.mjs';

export const MIN_INDEXABLE_TAG_POSTS = 3;

const STATIC_INDEXABLE_PATHS = ['/blog/', '/categorias/', '/tags/', '/buscar/'];

/**
 * Coleta as rotas HTML indexáveis (sem `noindex` / `noindex, follow`), sem duplicatas.
 * @template {{ id: string, data: { pubDate: string, slug: string, draft: boolean, categories?: string[], tags?: string[] } }} Post
 * @template {{ id: string, data: { pubDate: string, path: string, draft: boolean } }} Page
 * @param {Post[]} posts
 * @param {Page[]} pages
 */
export function collectSitemapPaths(posts, pages) {
  const orderedPosts = published(posts);
  const orderedPages = published(pages);
  const paths = [];
  const seen = new Set();

  /** @param {string} path */
  function add(path) {
    if (seen.has(path)) throw new Error('Rota duplicada no sitemap: ' + path);
    seen.add(path);
    paths.push(path);
  }

  for (const path of STATIC_INDEXABLE_PATHS) add(path);
  for (const page of orderedPages) add(pageRoute(page.data));
  for (const post of orderedPosts) add(postRoute(post.data));
  for (const year of collectYears(orderedPosts)) add(year.href);
  for (const category of collectCategories(orderedPosts)) add(category.href);
  for (const tag of collectTags(orderedPosts)) {
    if (tag.count >= MIN_INDEXABLE_TAG_POSTS) add(tag.href);
  }

  return paths;
}

/** @param {string[]} paths */
export function renderSitemapXml(paths) {
  const entries = paths
    .map(path => `  <url><loc>${escapeXml(siteUrl(path))}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}
