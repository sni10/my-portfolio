import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const list = (u?: string | string[]) => (u == null ? [] : [u].flat());
const links = z.union([z.string().url(), z.array(z.string().url())]).optional().transform(list);

// src/content/projects/<lang>/<id>.md. The ru file holds everything; uk/en files only translate
// title, summary and the body — the rest is taken from ru (src/i18n.ts).
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(200), // 1-2 sentences for the card; the md body goes to the project page
    images: z.array(z.string()).optional(), // /media/project1/1.png ... (files in public/); none = card without a gallery
    stack: z.array(z.string()).optional(),
    kind: z.enum(['site', 'github']).optional(),
    url: links, // live site(s)
    repos: links, // GitHub
    api: links, // API docs / GraphQL, shown on the project page only
    demo: z.string().optional(), // demo login / password
    order: z.number().optional(),
  }),
});

export const collections = { projects };
