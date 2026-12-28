import domino from '@mixmark-io/domino';
import { published } from './editorial.mjs';
import { isLocalDate, postRoute } from './post-route.mjs';
import { LANGUAGE, RSS_PATH, SITE_DESCRIPTION, SITE_NAME, siteUrl } from './site.mjs';
import { categoryLabel } from './taxonomias.mjs';

export const RSS_LIMIT = 30;
export const RSS_EXCERPT_LENGTH = 280;

// Caracteres de controle inválidos em XML 1.0 (exceto TAB 0x09, LF 0x0A e CR 0x0D).
const INVALID_XML_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;

/** @param {string} value */
export function stripInvalidXmlChars(value) {
  return String(value).replace(INVALID_XML_CHARS, '');
}

/** @param {string} value */
export function escapeXml(value) {
  return stripInvalidXmlChars(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/** @param {string} localDate */
export function toRfc2822(localDate) {
  if (!isLocalDate(localDate)) throw new Error('Data local inválida para RSS: ' + localDate);
  return new Date(localDate + 'T12:00:00Z').toUTCString();
}

/**
 * Extrai resumo em texto limpo para o RSS a partir de `description` ou do HTML renderizado.
 * @param {{ id: string, data: { description?: string }, rendered?: { html?: string }, body?: string }} post
 * @param {number} [maxLength]
 */
export function cleanExcerpt(post, maxLength = RSS_EXCERPT_LENGTH) {
  let raw = post.data?.description?.trim() ?? '';
  if (!raw && post.rendered?.html) {
    const doc = domino.createDocument();
    doc.body.innerHTML = post.rendered.html;
    raw = doc.body.textContent ?? '';
  }
  if (!raw && post.body) {
    raw = post.body
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[#>*_`~]+/g, ' ');
  }
  const normalized = stripInvalidXmlChars(raw).replace(/\s+/g, ' ').trim();
  if (!normalized) throw new Error('Post sem texto para resumo no RSS: ' + post.id);
  if (normalized.length <= maxLength) return normalized;
  const slice = normalized.slice(0, maxLength);
  const boundary = slice.lastIndexOf(' ');
  const truncated = boundary > Math.floor(maxLength * 0.6) ? slice.slice(0, boundary) : slice;
  return truncated.replace(/[,;:.!?-]+$/, '') + '…';
}

/**
 * Gera o documento XML RSS 2.0 determinístico com os posts mais recentes.
 * @param {Array<{ id: string, data: { title: string, description?: string, pubDate: string, slug: string, draft: boolean, categories?: string[] }, rendered?: { html?: string }, body?: string }>} posts
 * @param {{ limit?: number }} [options]
 */
export function renderRssXml(posts, options = {}) {
  const limit = options.limit ?? RSS_LIMIT;
  const items = published(posts).slice(0, limit);
  const selfUrl = siteUrl(RSS_PATH);
  const lastBuild = items.length > 0 ? `\n    <lastBuildDate>${toRfc2822(items[0].data.pubDate)}</lastBuildDate>` : '';

  const entries = items.map(post => {
    const link = siteUrl(postRoute(post.data));
    const description = cleanExcerpt(post);
    const categories = (post.data.categories ?? [])
      .map(slug => `\n      <category>${escapeXml(categoryLabel(slug))}</category>`)
      .join('');
    return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${toRfc2822(post.data.pubDate)}</pubDate>${categories}
      <description>${escapeXml(description)}</description>
    </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(siteUrl('/'))}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>${escapeXml(LANGUAGE)}</language>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />${lastBuild}
${entries}
  </channel>
</rss>
`;
}
