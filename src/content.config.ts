import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const list = (u?: string | string[]) => (u == null ? [] : [u].flat());

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200), // 1-2 sentences for the card; the md body goes to the project page
    images: z.array(z.string()).min(1), // /media/project1/1.png ... (files in public/)
    stack: z.array(z.string()).default([]),
    kind: z.enum(['site', 'github']).default('site'),
    url: z.union([z.string().url(), z.array(z.string().url())]).optional().transform(list), // live site(s)
    repos: z.union([z.string().url(), z.array(z.string().url())]).optional().transform(list), // GitHub
    order: z.number().default(0),
  }),
});

export const collections = { projects };
