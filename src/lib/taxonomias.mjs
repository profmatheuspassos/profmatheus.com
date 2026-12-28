import catalog from '../data/taxonomias.json' with { type: 'json' };
import { published } from './editorial.mjs';

export const CATEGORY_LABELS = Object.freeze({ ...catalog.categories });
export const TAG_LABELS = Object.freeze({ ...catalog.tags });
export const TAG_ALIASES = Object.freeze({ ...catalog.tagAliases });

const collator = new Intl.Collator('pt-BR', { sensitivity: 'base' });

/** @param {string} slug */
export function categoryLabel(slug) {
  const label = CATEGORY_LABELS[slug];
  if (!label) throw new Error('Categoria sem rótulo cadastrado: ' + slug);
  return label;
}

/** @param {string} slug */
export function tagLabel(slug) {
  if (Object.hasOwn(TAG_ALIASES, slug)) {
    throw new Error('Alias residual de tag não normalizado: ' + slug);
  }
  const label = TAG_LABELS[slug];
  if (!label) throw new Error('Tag sem rótulo cadastrado: ' + slug);
  return label;
}

/** @param {string} slug */
export function categoryRoute(slug) {
  categoryLabel(slug);
  return '/category/' + slug + '/';
}

/** @param {string} slug */
export function tagRoute(slug) {
  tagLabel(slug);
  return '/tag/' + slug + '/';
}

/** @param {string} year */
export function yearRoute(year) {
  if (!/^\d{4}$/.test(year)) throw new Error('Ano inválido: ' + year);
  return '/' + year + '/';
}

/**
 * Normaliza e deduplica uma lista de tags aplicando o mapa de aliases D3.
 * Preserva a ordem original da primeira ocorrência canônica.
 * @param {string[]} tags
 */
export function normalizeTags(tags) {
  const result = [];
  const seen = new Set();
  for (const raw of tags) {
    const canonical = TAG_ALIASES[raw] ?? raw;
    if (!seen.has(canonical)) {
      seen.add(canonical);
      result.push(canonical);
    }
  }
  return result;
}

/**
 * @template {{ id: string, data: { pubDate: string, draft: boolean, categories?: string[] } }} Post
 * @param {Post[]} posts
 */
export function collectCategories(posts) {
  /** @type {Map<string, Post[]>} */
  const groups = new Map();
  for (const post of published(posts)) {
    for (const slug of post.data.categories ?? []) {
      categoryLabel(slug);
      const list = groups.get(slug) ?? [];
      list.push(post);
      groups.set(slug, list);
    }
  }
  return [...groups.entries()]
    .map(([slug, items]) => ({
      slug,
      label: categoryLabel(slug),
      href: categoryRoute(slug),
      posts: items,
      count: items.length,
    }))
    .sort((a, b) => b.count - a.count || collator.compare(a.label, b.label));
}

/**
 * @template {{ id: string, data: { pubDate: string, draft: boolean, tags?: string[] } }} Post
 * @param {Post[]} posts
 */
export function collectTags(posts) {
  /** @type {Map<string, Post[]>} */
  const groups = new Map();
  for (const post of published(posts)) {
    for (const slug of post.data.tags ?? []) {
      tagLabel(slug);
      const list = groups.get(slug) ?? [];
      list.push(post);
      groups.set(slug, list);
    }
  }
  return [...groups.entries()]
    .map(([slug, items]) => ({
      slug,
      label: tagLabel(slug),
      href: tagRoute(slug),
      posts: items,
      count: items.length,
    }))
    .sort((a, b) => b.count - a.count || collator.compare(a.label, b.label));
}

/**
 * Agrupa tags por inicial alfabética (`0-9` e `A`-`Z`, sem acentos) para navegação em `/tags/`.
 * @template {{ slug: string, label: string, href: string, count: number }} TagItem
 * @param {TagItem[]} tags
 */
export function groupTagsByInitial(tags) {
  /** @type {Map<string, TagItem[]>} */
  const groups = new Map();
  const sorted = [...tags].sort((a, b) => collator.compare(a.label, b.label));
  for (const item of sorted) {
    const first = item.label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase();
    const key = /^[A-Z]$/.test(first) ? first : '0-9';
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === '0-9' ? -1 : b === '0-9' ? 1 : a.localeCompare(b)))
    .map(([key, items]) => ({
      key,
      label: key === '0-9' ? '0–9' : key,
      id: key === '0-9' ? 'grupo-0-9' : 'grupo-' + key.toLowerCase(),
      items,
    }));
}

/**
 * @template {{ id: string, data: { pubDate: string, draft: boolean } }} Post
 * @param {Post[]} posts
 */
export function collectYears(posts) {
  /** @type {Map<string, Post[]>} */
  const groups = new Map();
  for (const post of published(posts)) {
    const year = post.data.pubDate.slice(0, 4);
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, items]) => ({
      year,
      href: yearRoute(year),
      posts: items,
      count: items.length,
    }));
}
