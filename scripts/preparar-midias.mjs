import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const OWN_HOSTS = new Set([
  'profmatheus.com',
  'www.profmatheus.com',
  'profmatheuspassos.com.br',
  'www.profmatheuspassos.com.br',
]);
const PENSAR_HOST = 'pensarpoliticamente.files.wordpress.com';
const EXCLUDED_POST_IDS = new Set(['2710']);
const MAX_SIDE = 1600;

function usage() {
  console.log('Uso: node scripts/preparar-midias.mjs --origem <diretorio-clone-midias-sessao4>');
}

function normalizeAsciiSegment(segment) {
  const ascii = segment
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  assert.ok(ascii.length > 0, 'Segmento vazio após normalização ASCII: ' + segment);
  return ascii;
}

function buildMediaRelPath(group, pathnameDecoded, stripThumbSuffix, ext) {
  let rel = pathnameDecoded.replace(/^\/+/, '');
  if (group === 'own-image') {
    assert.ok(rel.startsWith('wp-content/uploads/'), 'Caminho próprio inesperado: ' + pathnameDecoded);
    rel = rel.slice('wp-content/uploads/'.length);
  }
  const parts = rel.split('/');
  const filename = parts.pop();
  assert.ok(filename, 'Arquivo sem nome: ' + pathnameDecoded);
  const dotIdx = filename.lastIndexOf('.');
  let stem = dotIdx > 0 ? filename.slice(0, dotIdx) : filename;
  if (stripThumbSuffix) {
    stem = stem.replace(/-\d+x\d+$/, '');
  }
  const safeParts = parts.map(normalizeAsciiSegment);
  const safeName = normalizeAsciiSegment(stem) + ext;
  const prefix = group === 'own-image' ? 'profmatheus' : 'pensarpoliticamente';
  return ['midia', prefix, ...safeParts, safeName].join('/');
}

function walkMd(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMd(full));
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

function urlLookupKey(rawUrl) {
  const decoded = rawUrl.replace(/&amp;/g, '&').trim();
  const parsed = decoded.startsWith('//')
    ? URL.parse('https:' + decoded)
    : /^https?:\/\//i.test(decoded)
      ? URL.parse(decoded)
      : decoded.startsWith('/')
        ? URL.parse(decoded, 'https://profmatheus.com')
        : null;
  if (!parsed) return null;
  const host = parsed.hostname.toLowerCase();
  const normHost = OWN_HOSTS.has(host) ? 'profmatheus.com' : host;
  let pathDecoded;
  try {
    pathDecoded = decodeURIComponent(parsed.pathname);
  } catch {
    pathDecoded = parsed.pathname;
  }
  return `${normHost}${pathDecoded}`;
}

function rewriteMarkdown(content, imageMap, docMap) {
  let out = '';
  let i = 0;
  let imgRewrites = 0;
  let imgLinkRewrites = 0;
  let docLinkRewrites = 0;

  function mapUrl(raw, isImageContext) {
    const key = urlLookupKey(raw);
    if (!key) return null;
    if (imageMap.has(key)) {
      if (isImageContext) imgRewrites++;
      else imgLinkRewrites++;
      return imageMap.get(key);
    }
    if (!isImageContext && docMap.has(key)) {
      docLinkRewrites++;
      return docMap.get(key);
    }
    return null;
  }

  // Pass 1: rewrite Markdown images ![alt](url ...) and links [...](url ...)
  // Using balanced scanning so nested [![alt](img)](link) rewrites both inner image and outer link.
  function rewriteMdPass(str) {
    let res = '';
    let idx = 0;
    while (idx < str.length) {
      if (str[idx] === '[' && (idx === 0 || str[idx - 1] !== '\\')) {
        const isImg = idx > 0 && str[idx - 1] === '!';
        let j = idx + 1;
        let depth = 1;
        while (j < str.length && depth > 0) {
          if (str[j] === '\\' && j + 1 < str.length) { j += 2; continue; }
          if (str[j] === '[') depth++;
          else if (str[j] === ']') depth--;
          j++;
        }
        if (depth === 0 && str[j] === '(') {
          const inner = str.slice(idx + 1, j - 1);
          const rewrittenInner = isImg ? inner : rewriteMdPass(inner);
          let k = j + 1;
          while (k < str.length && /\s/.test(str[k])) k++;
          let urlStart = k;
          let urlEnd = k;
          let wrappedAngle = false;
          if (str[k] === '<') {
            wrappedAngle = true;
            const endAngle = str.indexOf('>', k + 1);
            if (endAngle !== -1) {
              urlStart = k + 1;
              urlEnd = endAngle;
              k = endAngle + 1;
            }
          } else {
            let pDepth = 0;
            while (k < str.length) {
              const ch = str[k];
              if (ch === '\\' && k + 1 < str.length) { k += 2; continue; }
              if (ch === '(') pDepth++;
              else if (ch === ')') {
                if (pDepth === 0) break;
                pDepth--;
              } else if (/\s/.test(ch) && pDepth === 0) break;
              k++;
            }
            urlEnd = k;
          }
          // advance past optional title to ')'
          let closeIdx = k;
          while (closeIdx < str.length && /\s/.test(str[closeIdx])) closeIdx++;
          if (closeIdx < str.length && (str[closeIdx] === '"' || str[closeIdx] === "'")) {
            const q = str[closeIdx++];
            while (closeIdx < str.length && str[closeIdx] !== q) {
              if (str[closeIdx] === '\\') closeIdx++;
              closeIdx++;
            }
            if (closeIdx < str.length) closeIdx++;
            while (closeIdx < str.length && /\s/.test(str[closeIdx])) closeIdx++;
          }
          if (str[closeIdx] === ')') {
            const rawUrl = str.slice(urlStart, urlEnd).trim();
            const mapped = mapUrl(rawUrl, isImg);
            const destTail = str.slice(wrappedAngle ? urlEnd + 1 : urlEnd, closeIdx);
            const finalDest = mapped
              ? (wrappedAngle ? `<${mapped}>` : mapped)
              : str.slice(j + 1, wrappedAngle ? urlEnd + 1 : urlEnd);
            const prefixSpace = mapped ? str.slice(j + 1, wrappedAngle ? urlStart - 1 : urlStart) : '';
            res += `[${rewrittenInner}](${prefixSpace}${finalDest}${destTail})`;
            idx = closeIdx + 1;
            continue;
          }
        }
      }
      res += str[idx++];
    }
    return res;
  }

  out = rewriteMdPass(content);

  // Pass 2: rewrite HTML <img src="..."> and <a href="...">
  out = out.replace(/<(img|a)\b([^>]*?)>/gi, (full, tag, attrs) => {
    const isImg = tag.toLowerCase() === 'img';
    const attrName = isImg ? 'src' : 'href';
    const re = new RegExp(`(\\b${attrName}\\s*=\\s*)(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
    const replaced = attrs.replace(re, (m, prefix, dq, sq, bare) => {
      const rawUrl = (dq ?? sq ?? bare ?? '').trim();
      const mapped = mapUrl(rawUrl, isImg);
      if (!mapped) return m;
      const quote = dq !== undefined ? '"' : sq !== undefined ? "'" : '"';
      return `${prefix}${quote}${mapped}${quote}`;
    });
    return `<${tag}${replaced}>`;
  });

  return { text: out, imgRewrites, imgLinkRewrites, docLinkRewrites };
}

async function main() {
  const { values } = parseArgs({
    options: {
      origem: { type: 'string' },
      help: { type: 'boolean' },
    },
  });
  if (values.help || !values.origem) {
    usage();
    process.exit(values.help ? 0 : 1);
  }

  const sourceRoot = resolve(values.origem);
  const manifestPath = join(sourceRoot, 'manifest.json');
  assert.ok(existsSync(manifestPath), 'manifest.json não encontrado em ' + sourceRoot);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

  const publicMidia = resolve('public/midia');
  const publicUploads = resolve('public/wp-content/uploads');
  rmSync(publicMidia, { recursive: true, force: true });
  rmSync(publicUploads, { recursive: true, force: true });

  const imageMap = new Map();
  const docMap = new Map();
  const usedTargets = new Set();

  let rawImgBytes = 0;
  let outImgBytes = 0;
  let rawDocBytes = 0;
  let convertedCount = 0;
  let gifDecision = null;

  for (const item of manifest.items) {
    if (item.status !== 200) continue;

    if (item.group === 'own-doc') {
      const srcFile = join(sourceRoot, item.localPath);
      assert.ok(existsSync(srcFile), 'Documento ausente: ' + srcFile);
      assert.ok(item.pathnameDecoded.startsWith('/wp-content/uploads/'), 'Caminho de documento inesperado: ' + item.pathnameDecoded);
      const destFile = resolve('public', item.pathnameDecoded.slice(1));
      mkdirSync(dirname(destFile), { recursive: true });
      copyFileSync(srcFile, destFile);
      rawDocBytes += statSync(destFile).size;
      const key = `profmatheus.com${item.pathnameDecoded}`;
      docMap.set(key, item.pathnameDecoded);
      continue;
    }

    if (item.group !== 'own-image' && item.group !== 'wpcom-pensarpoliticamente') continue;

    // Excluir mídias exclusivas de posts removidos (S4-7/1: post 2710)
    if (item.wpIds.every(id => EXCLUDED_POST_IDS.has(String(id)))) continue;

    const useFull = item.group === 'own-image' && item.fullSize?.status === 200 && item.fullSize?.localPath;
    const srcRel = useFull ? item.fullSize.localPath : item.localPath;
    const srcFile = join(sourceRoot, srcRel);
    assert.ok(existsSync(srcFile), 'Imagem fonte ausente: ' + srcFile);
    const srcSize = statSync(srcFile).size;
    rawImgBytes += srcSize;

    const srcMeta = await sharp(srcFile, { animated: true }).metadata();
    const isAnimatedGif = item.ext.toLowerCase() === '.gif' && (srcMeta.pages ?? 1) > 1;

    let finalExt = '.webp';
    let outBuffer;

    if (isAnimatedGif) {
      // S4-8 = A: testar WebP animado (q=60, effort=6); se maior que GIF original, fallback para GIF sem metadados
      const webpCandidate = await sharp(srcFile, { animated: true })
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 60, effort: 6 })
        .toBuffer();

      if (webpCandidate.length <= srcSize) {
        finalExt = '.webp';
        outBuffer = webpCandidate;
        gifDecision = {
          file: item.pathnameDecoded,
          chosen: 'webp',
          originalBytes: srcSize,
          webpBytes: webpCandidate.length,
          finalBytes: webpCandidate.length,
        };
      } else {
        finalExt = '.gif';
        const gifReprocessed = await sharp(srcFile, { animated: true })
          .gif()
          .toBuffer();
        outBuffer = gifReprocessed;
        gifDecision = {
          file: item.pathnameDecoded,
          chosen: 'gif-fallback',
          originalBytes: srcSize,
          webpBytes: webpCandidate.length,
          finalBytes: gifReprocessed.length,
        };
      }
    } else {
      outBuffer = await sharp(srcFile)
        .rotate()
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toBuffer();
    }

    const relPath = buildMediaRelPath(item.group, item.pathnameDecoded, Boolean(useFull), finalExt);
    assert.ok(!usedTargets.has(relPath), 'Colisão de caminho normalizado: ' + relPath);
    usedTargets.add(relPath);

    const destFile = resolve('public', relPath);
    mkdirSync(dirname(destFile), { recursive: true });
    writeFileSync(destFile, outBuffer);

    // Validação imediata de dimensões e zero metadados EXIF/IPTC/XMP
    const checkMeta = await sharp(destFile, { animated: true }).metadata();
    assert.ok(!checkMeta.exif && !checkMeta.iptc && !checkMeta.xmp, 'Metadados residuais em ' + relPath);
    const frameHeight = checkMeta.pageHeight ?? checkMeta.height;
    assert.ok(checkMeta.width <= MAX_SIDE && frameHeight <= MAX_SIDE, 'Dimensão acima de 1600 px em ' + relPath);

    outImgBytes += outBuffer.length;
    convertedCount++;

    const publicUrl = '/' + relPath;
    const hostKey = item.group === 'own-image' ? 'profmatheus.com' : PENSAR_HOST;
    imageMap.set(`${hostKey}${item.pathnameDecoded}`, publicUrl);
    if (useFull && item.fullSize?.pathnameDecoded) {
      imageMap.set(`${hostKey}${item.fullSize.pathnameDecoded}`, publicUrl);
    }
  }

  // Reescrita determinística dos arquivos Markdown
  const mdFiles = [...walkMd(resolve('src/content/posts')), ...walkMd(resolve('src/content/pages'))];
  let modifiedFiles = 0;
  let totalImgRewrites = 0;
  let totalImgLinkRewrites = 0;
  let totalDocLinkRewrites = 0;

  for (const file of mdFiles) {
    const before = readFileSync(file, 'utf8');
    const { text: after, imgRewrites, imgLinkRewrites, docLinkRewrites } = rewriteMarkdown(before, imageMap, docMap);
    if (after !== before) {
      writeFileSync(file, after, 'utf8');
      modifiedFiles++;
      totalImgRewrites += imgRewrites;
      totalImgLinkRewrites += imgLinkRewrites;
      totalDocLinkRewrites += docLinkRewrites;
    }
  }

  console.log(JSON.stringify({
    imagesConverted: convertedCount,
    rawImgMB: Number((rawImgBytes / 1024 / 1024).toFixed(2)),
    outImgMB: Number((outImgBytes / 1024 / 1024).toFixed(2)),
    docsCopied: docMap.size,
    docsMB: Number((rawDocBytes / 1024 / 1024).toFixed(2)),
    gifDecision,
    markdownFilesModified: modifiedFiles,
    rewrites: {
      images: totalImgRewrites,
      imageLinks: totalImgLinkRewrites,
      docLinks: totalDocLinkRewrites,
    },
  }, null, 2));
}

await main();
