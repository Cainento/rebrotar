import { defineConfig } from 'astro/config';

// public address: the Vercel URL until a domain is registered (override with SITE_URL)
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://rebrotar-mauve.vercel.app',
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always' }, // ~30 KB of CSS in total: inlining removes render-blocking requests
  vite: { worker: { format: 'es' } }, // MapLibre 6 runs its worker as an ES module
});
