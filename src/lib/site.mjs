export const SITE_URL = 'https://profmatheus.com';
export const LANGUAGE = 'pt-BR';
export const ARCHIVE_NOTICE = '';

/** @param {string} path */
export function siteUrl(path) {
  const url = new URL(path, SITE_URL);
  if (url.origin !== SITE_URL) throw new Error('URL fora do site.');
  return url.href;
}

export const SITE_NAME = 'profmatheus.com';
export const NAVIGATION = [
  { href: '/', label: 'Início' },
  { href: '/blog/', label: 'Blog' },
  { href: '/buscar/', label: 'Buscar' },
];
