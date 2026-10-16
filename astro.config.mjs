import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://m314.dev',
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
});
