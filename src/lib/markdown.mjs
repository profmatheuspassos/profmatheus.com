// @ts-check
import { SITE_URL } from './site.mjs';

/**
 * @param {unknown} src
 * @param {unknown} alt
 * @param {boolean} inLink
 * @returns {import('satteri').HastContent | undefined}
 */
export function substituirImagem(src, alt, inLink) {
  const url = typeof src === 'string' && src ? URL.parse(src, SITE_URL) : null;
  // Permite apenas mídias otimizadas localmente sob /midia/ da própria origem.
  if (url?.origin === SITE_URL && url.protocol === 'https:' && url.pathname.startsWith('/midia/')) return;

  /** @type {import('hast').Text} */
  const label = { type: 'text', value: typeof alt === 'string' && alt ? alt : 'Imagem externa' };
  if (inLink || !url || !['http:', 'https:'].includes(url.protocol)) return label;

  // Conservar o URL original, inclusive consulta, codificação e fragmento.
  return { type: 'element', tagName: 'a', properties: { href: String(src) }, children: [label] };
}

/** @type {import('satteri').HastPluginDefinition} */
const imagens = {
  name: 'imagens-do-acervo',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      /** @type {ReturnType<typeof ctx.parent>} */
      let parent = ctx.parent(node);
      while (parent && !(parent.type === 'element' && parent.tagName === 'a')) {
        parent = ctx.parent(parent);
      }
      const { src, alt } = node.properties;
      const replacement = substituirImagem(src, alt, Boolean(parent));
      if (replacement) {
        ctx.replaceNode(node, replacement);
      } else {
        ctx.replaceNode(node, {
          type: 'element',
          tagName: 'img',
          properties: { ...node.properties, loading: 'lazy', decoding: 'async' },
          children: [],
        });
      }
    },
  },
};

/**
 * @param {import('astro/markdown').MarkdownProcessor} processor
 * @returns {processor is import('astro/markdown').MarkdownProcessor<import('@astrojs/markdown-satteri').SatteriResolvedOptions>}
 */
function usaSatteri(processor) {
  return processor.name === 'satteri';
}

/** @type {import('astro').AstroIntegration} */
export const adaptarMarkdown = {
  name: 'acervo-markdown',
  hooks: {
    'astro:config:setup'({ config }) {
      const { processor } = config.markdown;
      if (!usaSatteri(processor)) throw new Error('O acervo exige o processador Sätteri.');
      // Expõe também as tags HTML embutidas ao visitante. Não sanitiza o HTML.
      processor.options.features.rawHtml = true;
      const plugins = processor.options.hastPlugins;
      if (!plugins.includes(imagens)) plugins.push(imagens);
    },
  },
};
