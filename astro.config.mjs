// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.arkansaudi.co',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  devToolbar: { enabled: false },
  vite: {
    // Dev only: lets a Cloudflare quick tunnel reach the dev server for phone previews.
    server: { allowedHosts: ['.trycloudflare.com'] },
    build: { cssMinify: 'lightningcss' },
  },
});
