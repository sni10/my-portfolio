import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    images: z.array(z.string()).min(1), // /media/project1/1.png ... (files in public/)
    kind: z.enum(['site', 'github']).default('site'),
    // one link or a list
    url: z.union([z.string().url(), z.array(z.string().url())]).optional()
      .transform((u) => (u == null ? [] : [u].flat())),
    order: z.number().default(0),
  }),
});

export const collections = { projects };
