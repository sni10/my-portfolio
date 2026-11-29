import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: https://sni10.github.io/my-portfolio/
export default defineConfig({
  site: 'https://sni10.github.io',
  base: '/my-portfolio',
  vite: { plugins: [tailwindcss()] },
});
