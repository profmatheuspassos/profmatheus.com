import type { APIRoute } from 'astro';
import { SITEMAP_PATH, siteUrl } from '../lib/site.mjs';

export const GET: APIRoute = () => new Response(
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl(SITEMAP_PATH)}\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
