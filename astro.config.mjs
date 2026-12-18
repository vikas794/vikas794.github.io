import { defineConfig } from 'astro/config';

// Sitemap, robots, llms.txt and feeds are written from src/content by src/seo/generate.ts after the build.
export default defineConfig({
  site: 'https://vikas794.github.io',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
