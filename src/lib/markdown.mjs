import { SITE_URL } from './site.mjs';

// Preserva href, consulta e fragmento. Só imagens da própria origem são carregadas.
export function adaptarMarkdown() {
  function visit(parent, inLink = false) {
    for (const [index, node] of (parent.children ?? []).entries()) {
      if (node.type !== 'element') continue;
      if (node.tagName !== 'img') {
        visit(node, inLink || node.tagName === 'a');
        continue;
      }

      const { src, alt } = node.properties ?? {};
      const url = typeof src === 'string' && src ? URL.parse(src, SITE_URL) : null;
      if (url?.origin === SITE_URL && url.protocol === 'https:') continue;

      const label = { type: 'text', value: alt || 'Imagem externa' };
      const canLink = url && ['http:', 'https:'].includes(url.protocol);
      parent.children[index] = !inLink && canLink
        ? { type: 'element', tagName: 'a', properties: { href: src }, children: [label] }
        : label;
    }
  }
  return (tree) => visit(tree);
}
