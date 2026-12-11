// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL / BASE_PATH are set by the GitHub Pages workflow (site served from /<repo>/).
// Locally and in production they fall back to the real domain served from the root.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.trustnexsolutions.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
