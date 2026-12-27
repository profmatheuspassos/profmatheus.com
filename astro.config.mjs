import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/lib/site.mjs';
import { adaptarMarkdown } from './src/lib/markdown.mjs';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { syntaxHighlight: false },
  integrations: [adaptarMarkdown],
  vite: {
    plugins: [tailwindcss()],
    build: {
      // A CSP permite módulos da mesma origem, sem URLs de dados para scripts.
      assetsInlineLimit: (file) => /\.m?js$/.test(file) ? false : undefined,
    },
  },
});
