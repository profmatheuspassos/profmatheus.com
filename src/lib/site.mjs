export const SITE_URL = 'https://profmatheus.com';
export const LANGUAGE = 'pt-BR';
export const ARCHIVE_NOTICE = 'Acervo de textos e publicações — mantido para consulta';
export const PUBLIC_CONTACT_EMAIL = 'contato@dponapratica.com.br';

/** @param {string} path */
export function siteUrl(path) {
  const url = new URL(path, SITE_URL);
  if (url.origin !== SITE_URL) throw new Error('URL fora do site.');
  return url.href;
}

export const SITE_NAME = 'profmatheus.com';
export const SITE_DESCRIPTION = 'Acervo de textos e publicações de Matheus Passos.';
export const RSS_PATH = '/rss.xml';
export const SITEMAP_PATH = '/sitemap.xml';

export const NAVIGATION = [
  { href: '/', label: 'Início' },
  { href: '/blog/', label: 'Blog' },
  { href: '/categorias/', label: 'Categorias' },
  { href: '/sobre-o-autor/', label: 'Sobre o autor' },
  { href: '/sobre-o-site/', label: 'Sobre o site' },
  { href: '/buscar/', label: 'Buscar' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Acervo e autor',
    links: [
      { href: '/sobre-o-autor/artigos-publicados/', label: 'Artigos' },
      { href: '/sobre-o-autor/cursos/', label: 'Cursos' },
      { href: '/sobre-o-autor/livros/', label: 'Livros' },
      { href: '/tags/', label: 'Tags' },
    ],
  },
  {
    title: 'Institucional',
    links: [
      { href: '/contato/', label: 'Contato' },
      { href: '/redes-sociais/', label: 'Redes sociais' },
      { href: '/termos-de-uso-do-site/', label: 'Termos de Uso do Site' },
      { href: '/aviso-de-privacidade-geral/', label: 'Privacidade' },
      { href: '/disclaimer/', label: 'Disclaimer' },
    ],
  },
];

export const AUTHOR_SUBPAGES = [
  { href: '/sobre-o-autor/', label: 'Sobre o autor' },
  { href: '/sobre-o-autor/artigos-publicados/', label: 'Artigos publicados' },
  { href: '/sobre-o-autor/cursos/', label: 'Cursos' },
  { href: '/sobre-o-autor/livros/', label: 'Livros' },
];

/**
 * Indica se o item do menu principal corresponde à página ou seção atual.
 * @param {string} href
 * @param {string} pathname
 */
export function isActiveNav(href, pathname) {
  if (href === '/') return pathname === '/';
  if (href === '/blog/') {
    return pathname === '/blog/' || pathname.startsWith('/blog/page/') || /^\/\d{4}\/$/.test(pathname);
  }
  if (href === '/categorias/') {
    return pathname === '/categorias/' || pathname.startsWith('/category/');
  }
  if (href === '/sobre-o-autor/') {
    return pathname === '/sobre-o-autor/' || pathname.startsWith('/sobre-o-autor/');
  }
  return pathname === href;
}
