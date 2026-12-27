import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, type Loader } from 'astro/loaders';
import { isLocalDate, isSlug } from './lib/post-route.mjs';
import { isPagePath } from './lib/page-route.mjs';
import { onlyPlaceholder } from './lib/editorial.mjs';

// Uma coleção reservada ainda não tem Markdown. No dev, manter o watcher do glob.
function markdown(name: 'posts' | 'pages'): Loader {
  const loader = glob({ base: './src/content/' + name, pattern: '**/*.md' });
  return {
    ...loader,
    async load(context) {
      if (!context.watcher && onlyPlaceholder(name)) {
        context.store.clear();
        return;
      }
      await loader.load(context);
    },
  };
}

const common = z.object({
  wordpressId: z.number().int().positive().optional(),
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.string().refine(isLocalDate, 'Informe uma data local em AAAA-MM-DD.'),
  updatedAt: z.string().refine(isLocalDate).optional(),
  draft: z.boolean().default(false),
});

const posts = defineCollection({
  loader: markdown('posts'),
  schema: common.extend({
    slug: z.string().refine(isSlug),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: markdown('pages'),
  schema: common.extend({ path: z.string().refine(isPagePath) }),
});

export const collections = { posts, pages };
