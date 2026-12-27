import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { isLocalDate, isSlug } from './lib/post-route.mjs';
import { isPagePath } from './lib/page-route.mjs';

const common = z.object({
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.string().refine(isLocalDate, 'Informe uma data local em AAAA-MM-DD.'),
  updatedAt: z.string().refine(isLocalDate).optional(),
  draft: z.boolean().default(false),
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: common.extend({
    slug: z.string().refine(isSlug),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: common.extend({ path: z.string().refine(isPagePath) }),
});

export const collections = { posts, pages };
