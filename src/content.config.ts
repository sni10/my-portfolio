import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    cover: z.string(), // /media/project1/cover.png
    kind: z.enum(['site', 'github']).default('site'),
    url: z.string().url().optional(),
    order: z.number().default(0),
  }),
});

export const collections = { projects };
