// A data de calendário do texto é independente do fuso da máquina de build.
/** @param {string} value */
export function isLocalDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const day = new Date(value + 'T00:00:00Z');
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

/** @param {string} value */
export function isSlug(value) {
  return typeof value === 'string' && /^[a-z0-9_-]+$/.test(value);
}

/** @param {{pubDate: string, slug: string}} post */
export function postRoute({ pubDate, slug }) {
  if (!isLocalDate(pubDate) || !isSlug(slug)) throw new Error('Data ou slug inválido.');
  return '/' + pubDate.replaceAll('-', '/') + '/' + slug + '/';
}
