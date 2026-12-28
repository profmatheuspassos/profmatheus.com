import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { SITE_URL } from '../src/lib/site.mjs';

const HELP = `Uso: npm run check:server -- --url <https://origem> [opções]

Valida, em modo somente leitura, cabeçalhos de segurança, redirecionamentos 301/410,
bloqueio de dotfiles, 404, MIME types e Cache-Control em um servidor real.

Opções:
  --url <URL>       Origem principal a validar (ex.: https://profmatheus.com)
  --http <URL>      Origem HTTP opcional para validar 301 -> HTTPS canônico
  --www <URL>       Origem www opcional para validar 301 -> host canônico
  --canonical <URL> Origem canônica esperada nos Location (padrão: ${SITE_URL})
  --timeout <ms>    Tempo limite por requisição em ms (padrão: 10000)
  --help            Exibe esta ajuda
`;

const DEFAULT_SAMPLE_PDF = '/wp-content/uploads/2017/12/termos-condicoes-CMC-V-1.pdf';
const DEFAULT_SAMPLE_DOCX = '/wp-content/uploads/2019/12/191119_contract-template-english-Art-26-final-engl.docx';
const DEFAULT_SAMPLE_PPTX = '/wp-content/uploads/2012/06/2012-1_aula_nazismo-cc3b3pia.pptx';

/** @param {string} raw */
function normalizeOrigin(raw) {
  const url = new URL(raw);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('Protocolo inválido: ' + raw);
  }
  return url.origin;
}

/**
 * @param {string} url
 * @param {{ method?: string, timeoutMs?: number }} [opts]
 */
async function request(url, { method = 'GET', timeoutMs = 10000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method,
      redirect: 'manual',
      signal: controller.signal,
      headers: { 'user-agent': 'profmatheus-check-server/1.0' },
    });
    // Descarta o corpo para liberar a conexão imediatamente.
    await res.body?.cancel();
    return res;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Executa a bateria de verificações somente leitura contra a origem informada.
 * @param {{
 *   url: string,
 *   http?: string,
 *   www?: string,
 *   canonical?: string,
 *   timeoutMs?: number,
 * }} config
 */
export async function checkServer(config) {
  const baseOrigin = normalizeOrigin(config.url);
  const canonicalOrigin = normalizeOrigin(config.canonical ?? SITE_URL);
  const timeoutMs = config.timeoutMs ?? 10000;
  const isHttps = baseOrigin.startsWith('https://');
  const results = [];

  /**
   * @param {string} name
   * @param {() => Promise<void>} fn
   */
  async function run(name, fn) {
    try {
      await fn();
      results.push({ name, ok: true });
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      results.push({ name, ok: false, detail });
    }
  }

  /** @param {Response} res @param {string} label */
  function assertSecurityHeaders(res, label) {
    const h = res.headers;
    const xcto = h.get('x-content-type-options');
    if (xcto?.toLowerCase() !== 'nosniff') throw new Error(`${label}: X-Content-Type-Options="${xcto}"`);

    const xfo = h.get('x-frame-options');
    if (xfo?.toUpperCase() !== 'DENY') throw new Error(`${label}: X-Frame-Options="${xfo}"`);

    const ref = h.get('referrer-policy');
    if (ref !== 'strict-origin-when-cross-origin') throw new Error(`${label}: Referrer-Policy="${ref}"`);

    const perm = h.get('permissions-policy');
    if (perm !== 'camera=(), microphone=(), geolocation=()') throw new Error(`${label}: Permissions-Policy="${perm}"`);

    const coop = h.get('cross-origin-opener-policy');
    if (coop !== 'same-origin') throw new Error(`${label}: Cross-Origin-Opener-Policy="${coop}"`);

    const corp = h.get('cross-origin-resource-policy');
    if (corp !== 'same-origin') throw new Error(`${label}: Cross-Origin-Resource-Policy="${corp}"`);

    const csp = h.get('content-security-policy') ?? '';
    if (!csp.includes("default-src 'none'") || !csp.includes("script-src 'self' 'wasm-unsafe-eval'")) {
      throw new Error(`${label}: CSP ausente ou divergente`);
    }
    if (/'unsafe-(?:inline|eval)'/i.test(csp)) {
      throw new Error(`${label}: CSP contém diretiva insegura`);
    }

    if (isHttps) {
      const hsts = h.get('strict-transport-security') ?? '';
      if (!/max-age=31536000/i.test(hsts) || /includeSubDomains|preload/i.test(hsts)) {
        throw new Error(`${label}: HSTS inesperado="${hsts}"`);
      }
    }
  }

  // 1. Páginas principais e cabeçalhos de segurança
  for (const path of ['/', '/buscar/', '/aviso-de-privacidade-geral/']) {
    await run(`200 + cabeçalhos de segurança em ${path}`, async () => {
      const res = await request(baseOrigin + path, { timeoutMs });
      if (res.status !== 200) throw new Error(`Esperado 200, obtido ${res.status}`);
      assertSecurityHeaders(res, path);
      const ct = res.headers.get('content-type') ?? '';
      if (!/text\/html/i.test(ct)) throw new Error(`Content-Type inesperado: ${ct}`);
      const cc = res.headers.get('cache-control') ?? '';
      if (!/no-cache/i.test(cc)) throw new Error(`Cache-Control inesperado: ${cc}`);
    });
  }

  // 2. Redirecionamentos 301 legados
  const redirects301 = [
    ['/livros/', '/sobre-o-autor/livros/'],
    ['/cursos/', '/sobre-o-autor/cursos/'],
    ['/inscreva-se/', '/inscreva-se-em-nossa-lista/'],
    ['/termos-de-uso-dos-comentarios/', '/termos-de-uso-do-site/'],
    ['/politica-de-privacidade/', '/aviso-de-privacidade-geral/'],
    ['/tag/rgpd/', '/tag/gdpr/'],
    ['/feed/', '/rss.xml'],
    ['/author/exemplo/', '/sobre-o-autor/'],
    ['/?s=lgpd', '/buscar/'],
  ];
  for (const [from, to] of redirects301) {
    await run(`301 ${from} -> ${to}`, async () => {
      const res = await request(baseOrigin + from, { timeoutMs });
      if (res.status !== 301) throw new Error(`Esperado 301, obtido ${res.status}`);
      const loc = res.headers.get('location');
      if (loc !== canonicalOrigin + to) throw new Error(`Location="${loc}", esperado "${canonicalOrigin + to}"`);
    });
  }

  // 3. Redirecionamentos opcionais HTTP e www -> origem canônica
  if (config.http) {
    const httpOrigin = normalizeOrigin(config.http);
    await run(`301 HTTP -> HTTPS canônico (${httpOrigin})`, async () => {
      const res = await request(httpOrigin + '/blog/', { timeoutMs });
      if (res.status !== 301) throw new Error(`Esperado 301, obtido ${res.status}`);
      const loc = res.headers.get('location');
      if (loc !== canonicalOrigin + '/blog/') throw new Error(`Location="${loc}"`);
    });
  }
  if (config.www) {
    const wwwOrigin = normalizeOrigin(config.www);
    await run(`301 www -> host canônico (${wwwOrigin})`, async () => {
      const res = await request(wwwOrigin + '/blog/', { timeoutMs });
      if (res.status !== 301) throw new Error(`Esperado 301, obtido ${res.status}`);
      const loc = res.headers.get('location');
      if (loc !== canonicalOrigin + '/blog/') throw new Error(`Location="${loc}"`);
    });
  }

  // 4. 410 Gone em feeds de comentários
  for (const path of ['/comments/feed/', '/2017/05/11/os-aparelhos-ideologicos-do-estado-2/feed/']) {
    await run(`410 Gone em ${path}`, async () => {
      const res = await request(baseOrigin + path, { timeoutMs });
      if (res.status !== 410) throw new Error(`Esperado 410, obtido ${res.status}`);
    });
  }

  // 5. 404 natural e bloqueio de dotfiles
  for (const path of ['/pagina-inexistente-homologacao/', '/.htaccess', '/.git/config']) {
    await run(`404 / bloqueio em ${path}`, async () => {
      const res = await request(baseOrigin + path, { timeoutMs });
      if (res.status !== 404 && res.status !== 403) {
        throw new Error(`Esperado 404 (ou 403 em dotfile), obtido ${res.status}`);
      }
      if (path === '/pagina-inexistente-homologacao/' && res.status !== 404) {
        throw new Error(`Esperado 404 na rota inexistente, obtido ${res.status}`);
      }
    });
  }

  // 6. MIME types e Cache-Control em XML, TXT, Pagefind e documentos
  const assets = [
    ['/rss.xml', /application\/rss\+xml/i, /no-cache/i],
    ['/sitemap.xml', /application\/xml/i, /no-cache/i],
    ['/robots.txt', /text\/plain/i, /no-cache/i],
    ['/pagefind/pagefind-entry.json', /application\/json/i, /no-cache/i],
    [DEFAULT_SAMPLE_PDF, /application\/pdf/i, /max-age=86400/i],
    [DEFAULT_SAMPLE_DOCX, /application\/vnd\.openxmlformats-officedocument\.wordprocessingml\.document/i, /max-age=86400/i],
    [DEFAULT_SAMPLE_PPTX, /application\/vnd\.openxmlformats-officedocument\.presentationml\.presentation/i, /max-age=86400/i],
  ];
  for (const [path, mimeRe, cacheRe] of assets) {
    await run(`MIME + Cache-Control em ${path}`, async () => {
      const res = await request(baseOrigin + path, { method: 'HEAD', timeoutMs });
      if (res.status !== 200) throw new Error(`Esperado 200, obtido ${res.status}`);
      const ct = res.headers.get('content-type') ?? '';
      if (!mimeRe.test(ct)) throw new Error(`Content-Type="${ct}" não casa com ${mimeRe}`);
      const cc = res.headers.get('cache-control') ?? '';
      if (!cacheRe.test(cc)) throw new Error(`Cache-Control="${cc}" não casa com ${cacheRe}`);
    });
  }

  const passed = results.filter(r => r.ok).length;
  const failed = results.filter(r => !r.ok);
  return { ok: failed.length === 0, passed, failed, total: results.length, results };
}

/** @param {string[]} argv */
export function parseCliArgs(argv) {
  const { values } = parseArgs({
    args: argv,
    options: {
      url: { type: 'string' },
      http: { type: 'string' },
      www: { type: 'string' },
      canonical: { type: 'string' },
      timeout: { type: 'string' },
      help: { type: 'boolean' },
    },
  });
  if (values.help) return { help: true };
  if (!values.url) throw new Error('Informe --url <https://origem>. Use --help para ver as opções.');
  const timeoutMs = values.timeout ? Number(values.timeout) : 10000;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('Valor inválido para --timeout.');
  return {
    help: false,
    url: values.url,
    http: values.http,
    www: values.www,
    canonical: values.canonical,
    timeoutMs,
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    const cfg = parseCliArgs(process.argv.slice(2));
    if (cfg.help) {
      console.log(HELP);
      process.exit(0);
    }
    const report = await checkServer(cfg);
    for (const item of report.results) {
      console.log((item.ok ? '[OK] ' : '[FALHA] ') + item.name + (item.detail ? ' — ' + item.detail : ''));
    }
    console.log(`\nResumo: ${report.passed}/${report.total} verificações aprovadas.`);
    if (!report.ok) process.exit(1);
  } catch (error) {
    console.error('Erro:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}
