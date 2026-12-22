import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readdirSync } from 'node:fs';

// The Writing page stays out of the sitemap until a post exists (drafts count; ponytail: read front matter if that matters).
const hasPosts = existsSync('src/content/blog') && readdirSync('src/content/blog').some((f) => f.endsWith('.md'));

export default defineConfig({
  site: 'https://m314.dev',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => hasPosts || !page.endsWith('/blog/') })],
  markdown: { shikiConfig: { theme: 'css-variables' } /* colours in global.css */ },
});
