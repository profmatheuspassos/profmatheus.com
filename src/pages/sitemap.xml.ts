import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { onlyPlaceholder } from '../lib/editorial.mjs';
import { collectSitemapPaths, renderSitemapXml } from '../lib/sitemap.mjs';

export const GET: APIRoute = async () => {
  const [posts, pages] = await Promise.all([
    onlyPlaceholder('posts') ? [] : getCollection('posts'),
    onlyPlaceholder('pages') ? [] : getCollection('pages'),
  ]);
  const paths = collectSitemapPaths(posts, pages);
  return new Response(renderSitemapXml(paths), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
