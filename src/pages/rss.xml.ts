import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { onlyPlaceholder } from '../lib/editorial.mjs';
import { renderRssXml } from '../lib/rss.mjs';

export const GET: APIRoute = async () => {
  const posts = onlyPlaceholder('posts') ? [] : await getCollection('posts');
  return new Response(renderRssXml(posts), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
