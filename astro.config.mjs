// @ts-check
import { defineConfig } from 'astro/config';

// Served by GitHub Pages at https://mosmith3asu.github.io/personal-website/
export default defineConfig({
  site: 'https://mosmith3asu.github.io',
  base: '/personal-website',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
