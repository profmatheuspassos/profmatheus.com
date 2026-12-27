import { isSlug } from './post-route.mjs';

/** @param {string} path */
export function isPagePath(path) {
  return path === '/' || (path.startsWith('/') && path.endsWith('/') &&
    path.slice(1, -1).split('/').every(isSlug));
}

/** @param {{path: string}} page */
export function pageRoute({ path }) {
  if (!isPagePath(path)) throw new Error('Caminho de página inválido.');
  return path;
}
