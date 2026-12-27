import { existsSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import domino from '@mixmark-io/domino';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import TurndownService from 'turndown';
import { stringify } from 'yaml';
import { isSlug, isLocalDate, postRoute } from '../src/lib/post-route.mjs';
import { pageRoute } from '../src/lib/page-route.mjs';
import { SITE_URL } from '../src/lib/site.mjs';
import { pilot } from './piloto.mjs';

const list = value => value === undefined ? [] : [].concat(value);
class ImportError extends Error {}
function requireValid(condition, message) {
  if (!condition) throw new ImportError(message);
}

export function options(args, env = process.env) {
  const { values } = parseArgs({ args, options: {
    xml: { type: 'string' }, ids: { type: 'string' }, help: { type: 'boolean' },
    'dry-run': { type: 'boolean' }, write: { type: 'boolean' }, check: { type: 'boolean' },
  } });
  if (values.help) return { help: true };
  const xml = values.xml ?? env.WP_EXPORT_XML;
  const modes = ['write', 'check', 'dry-run'].filter(k => values[k]);
  requireValid(xml && modes.length <= 1, 'Informe o XML e no máximo um modo.');
  const mode = modes[0] ?? 'dry-run';
  const ids = values.ids?.split(',') ?? [];
  requireValid((ids.length || mode === 'dry-run') && ids.every(s => /^[1-9]\d*$/.test(s)) &&
    new Set(ids).size === ids.length && ids.every(s => pilot.has(Number(s))), 'Seleção fora do piloto.');
  return { xml, ids: ids.map(Number), mode };
}

function readChannel(xml) {
  requireValid(!/<!\s*(DOCTYPE|ENTITY)\b/i.test(xml) && XMLValidator.validate(xml) === true,
    'XML inválido ou com declarações proibidas.');
  const parser = new XMLParser({
    parseTagValue: false, trimValues: false, ignoreAttributes: false,
    updateTag: name => ['wp:comment', 'wp:postmeta', 'dc:creator'].includes(name) ? false : name,
  });
  const channel = parser.parse(xml).rss?.channel;
  requireValid(channel?.['wp:wxr_version'] === '1.2' && channel.item, 'Esperado WXR 1.2.');
  return channel;
}

function safeUrl(value) {
  if (!value || /[\u0000-\u001f<>"\\]/.test(value)) return false;
  const url = URL.parse(value, SITE_URL);
  return url && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password;
}

// Somente comandos identificados no acervo. Colchetes de citações são texto.
function shortcodes(text) {
  return text
    .replace(/<!--\s*wp:jetpack\/contact-form\b[\s\S]*?<!--\s*\/wp:jetpack\/contact-form\s*-->/gi, '')
    .replace(/\[contact-form\b[^\]]*\][\s\S]*?\[\/contact-form\]/gi, '')
    .replace(/\[(?:contact-field|contact-form|metaslider)\b[^\]]*\]/gi, '')
    .replace(/\[caption\b([^\]]*)\]([\s\S]*?)\[\/caption\]/gi, (_, attrs, body) => {
      const caption = attrs.match(/\bcaption="([^"]*)"/)?.[1];
      const media = body.match(/^(.*?<img\b[^>]*>\s*(?:<\/a>)?)([\s\S]*)$/is);
      requireValid(media, 'Legenda sem imagem.');
      const label = caption ?? media[2].trim();
      return '<figure>' + media[1] + (label ? '<figcaption>' + label + '</figcaption>' : '') + '</figure>';
    })
    .replace(/\[youtube=([^\]]+)\]|\[embed\]([\s\S]*?)\[\/embed\]/gi, (_, video, embed) =>
      '<a href="' + (video ?? embed).trim().replaceAll('"', '&quot;') + '">Assistir ao vídeo</a>')
    .replace(/\[polldaddy\s+poll=["']?(\d+)["']?\s*\/?\]/gi, 'Enquete histórica Polldaddy (ID $1).')
    .replace(/\[wpvideo\s+([\w-]+)\s*\]/gi, 'Vídeo histórico WordPress (ID $1).');
}

const allowed = new Set(('p strong b i em u del s a img hr br h1 h2 h3 h4 h5 h6 blockquote ol ul li ' +
  'figure figcaption pre code sup sub dl dt dd cite table thead tbody tfoot tr td th caption').split(' '));
const drop = new Set(('script style template noscript object embed svg math form input textarea ' +
  'button select audio video canvas link meta base').split(' '));

// Reconstruir a árvore impede que atributos do WP passem implicitamente para o Markdown.
function clean(node, parent, doc) {
  if (node.nodeType === 3) {
    parent.appendChild(doc.createTextNode(node.data));
    return;
  }
  if (node.nodeType !== 1 || drop.has(node.localName)) return;
  const tag = node.localName;
  if (tag === 'iframe') {
    const src = node.getAttribute('src');
    if (safeUrl(src)) {
      const link = doc.createElement('a');
      link.setAttribute('href', src);
      link.textContent = 'Formulário histórico';
      parent.appendChild(link);
    }
    return;
  }
  let target = parent;
  const urlAttr = tag === 'img' ? 'src' : tag === 'a' ? 'href' : null;
  if (allowed.has(tag) && (!urlAttr || safeUrl(node.getAttribute(urlAttr)))) {
    target = doc.createElement(tag === 'h1' ? 'h2' : tag);
    if (urlAttr) target.setAttribute(urlAttr, node.getAttribute(urlAttr));
    if (tag === 'img') target.setAttribute('alt', node.getAttribute('alt') ?? '');
    const id = node.getAttribute('id') || (tag === 'a' && node.getAttribute('name'));
    if (id && /^[\w-]+$/.test(id)) target.setAttribute('id', id);
    parent.appendChild(target);
  } else if (tag === 'img') {
    parent.appendChild(doc.createTextNode(node.getAttribute('alt') ?? 'Imagem'));
  }
  for (const child of node.childNodes) clean(child, target, doc);
}

// O editor clássico deixa parágrafos implícitos entre elementos de bloco.
// Separá-los antes que o Turndown compacte o espaço em branco.
function paragraphs(root, doc) {
  const block = /^(P|H[1-6]|HR|UL|OL|DL|FIGURE|TABLE|PRE|BLOCKQUOTE)$/;
  let p;
  for (const child of Array.from(root.childNodes)) {
    if (block.test(child.nodeName)) {
      p = undefined;
      continue;
    }
    const parts = child.nodeType === 3 ? child.data.split(/(\n[ \t]*\n+)/) : [child];
    for (const part of parts) {
      if (typeof part === 'string') {
        if (/^\n[ \t]*\n/.test(part)) { p = undefined; continue; }
        if (!p && !part.trim()) continue;
      }
      if (!p) {
        p = doc.createElement('p');
        root.insertBefore(p, child);
      }
      p.appendChild(typeof part === 'string' ? doc.createTextNode(part) : part);
    }
    if (child.nodeType === 3) root.removeChild(child);
  }
  for (const img of root.querySelectorAll('p > img')) {
    if (img.nextSibling?.nodeType === 3 && /^\S/.test(img.nextSibling.data)) {
      img.nextSibling.data = ' ' + img.nextSibling.data;
    }
  }
}

export function convert(body) {
  const doc = domino.createDocument(shortcodes(body));
  const root = doc.createElement('div');
  for (const child of doc.body.childNodes) clean(child, root, doc);
  paragraphs(root, doc);
  const md = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', hr: '***' });
  const escape = md.escape.bind(md);
  md.escape = text => escape(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  // Conservar HTML semântico já sanitizado onde Markdown perderia estrutura.
  md.addRule('estrutura', {
    filter: node => node.hasAttribute('id') ||
      ['FIGURE', 'PRE', 'TABLE', 'DL', 'SUP', 'SUB', 'CITE', 'U', 'DEL', 'S'].includes(node.nodeName),
    replacement: (_, node) => node.isBlock ? '\n\n' + node.outerHTML + '\n\n' : node.outerHTML,
  });
  return md.turndown(root).trim();
}

function pagePath(record, records, seen = new Set()) {
  requireValid(record?.type === 'page' && !seen.has(record.id), 'Pai ausente ou ciclo.');
  seen.add(record.id);
  const prefix = record.parent === 0 ? '/' : pagePath(records.get(record.parent), records, seen);
  return pageRoute({ path: prefix + record.slug + '/' });
}

function terms(item, domain) {
  const values = list(item.category).filter(c => c['@_domain'] === domain).map(c => c['@_nicename']);
  requireValid(values.every(v => typeof v === 'string' && v.length), 'Taxonomia inválida.');
  return [...new Set(values)].sort();
}

function privacy(text, protectedValues) {
  const normalized = text.toLowerCase();
  requireValid(!/[\w.+%-]+@[\w.-]+\.[a-z]{2,}|mailto:|\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/i.test(text) &&
    !protectedValues.some(v => normalized.includes(v.toLowerCase())), 'Revisão privada necessária.');
}

export function plan(xml, ids) {
  const channel = readChannel(xml);
  const protectedValues = list(channel['wp:author']).flatMap(author =>
    [author['wp:author_login'], author['wp:author_email']]).filter(Boolean);
  const records = new Map();
  for (const item of list(channel.item)) {
    const type = item['wp:post_type'];
    if (!['post', 'page'].includes(type) || item['wp:status'] !== 'publish' || item['wp:post_password']) continue;
    const id = Number(item['wp:post_id']);
    requireValid(Number.isSafeInteger(id) && id > 0 && !records.has(id), 'ID inválido ou repetido.');
    records.set(id, { id, type, item, slug: item['wp:post_name'], parent: Number(item['wp:post_parent']) });
  }
  const paths = new Set(['/', '/buscar/', '/404/', '/404.html']);
  const files = [];
  for (const id of ids) {
    const expected = pilot.get(id);
    const record = records.get(id);
    requireValid(record && expected, 'Item ausente, restrito ou fora do piloto.');
    const { type, item, slug } = record;
    const title = item.title;
    const pubDate = item['wp:post_date']?.slice(0, 10);
    requireValid(title?.trim() && isSlug(slug) && isLocalDate(pubDate), 'Título, slug ou data inválida.');
    const post = type === 'post';
    const path = post ? postRoute({ slug, pubDate }) : pagePath(record, records);
    requireValid(!paths.has(path), 'Colisão de rotas.');
    paths.add(path);
    requireValid(item.link === SITE_URL + path && expected.title === title && expected.pubDate === pubDate &&
      expected.type === type && expected.slug === slug && expected.path === path, 'Divergência do inventário.');
    const meta = { title, pubDate, wordpressId: id };
    if (post) Object.assign(meta, { slug, categories: terms(item, 'category'), tags: terms(item, 'post_tag') });
    else meta.path = path;
    privacy(item['content:encoded'] ?? '', protectedValues);
    const body = convert(item['content:encoded'] ?? '');
    requireValid(body, 'Corpo vazio.');
    const text = '---\n' + stringify(meta, { lineWidth: 0, defaultStringType: 'QUOTE_DOUBLE',
      defaultKeyType: 'PLAIN' }) + '---\n\n' + body + '\n';
    privacy(text, protectedValues);
    const file = (post ? 'posts/' + pubDate + '-' + slug : 'pages' + path.slice(0, -1)) + '.md';
    files.push({ file, text });
  }
  return { eligible: records.size, files };
}

export function apply(files, mode, root = 'src/content') {
  if (mode === 'dry-run') return;
  requireValid(['write', 'check'].includes(mode), 'Modo inválido.');
  const pending = [];
  for (const { file, text } of files) {
    const dest = join(root, file);
    let current = root;
    for (const part of relative(root, dest).split(sep)) {
      current = join(current, part);
      requireValid(!lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink(), 'Link simbólico proibido.');
    }
    if (existsSync(dest)) {
      requireValid(readFileSync(dest, 'utf8') === text, 'Arquivo divergente. Escrita recusada.');
    } else {
      requireValid(mode === 'write', 'Arquivo ausente.');
      pending.push({ dest, text });
    }
  }
  for (const { dest, text } of pending) {
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, text, { flag: 'wx' });
  }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  try {
    const { xml, ids, mode, help } = options(process.argv.slice(2));
    if (help) {
      console.log('npm run importar:wordpress -- [--xml caminho | WP_EXPORT_XML no ambiente] ' +
        '[--ids 8,177261,...] [--dry-run (padrão) | --write | --check]\n' +
        'Sem IDs, somente contagem. Escrita e conferência restritas ao piloto da Sessão 3A.');
    } else {
      const { eligible, files } = plan(readFileSync(xml, 'utf8'), ids);
      apply(files, mode);
      const posts = files.filter(({ file }) => file.startsWith('posts/')).length;
      console.log(mode, '· elegíveis', eligible, '· selecionados', files.length,
        '· posts', posts, '· páginas', files.length - posts);
    }
  } catch (error) {
    // Nunca ecoar conteúdo, opções privadas ou mensagens de bibliotecas.
    console.error(error instanceof ImportError ? error.message : 'Falha ao ler, converter ou conferir a importação.');
    process.exitCode = 1;
  }
}
