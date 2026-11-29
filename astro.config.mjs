import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: https://sni10.github.io/my-portfolio/
export default defineConfig({
  site: 'https://sni10.github.io',
  base: '/my-portfolio',
  integrations: [sitemap({ i18n: { defaultLocale: 'ru', locales: { ru: 'ru', uk: 'uk', en: 'en' } } })],
  vite: { plugins: [tailwindcss()] },
});
