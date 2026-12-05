import { defineConfig } from 'vite';

// Static build for InfinityFree: everything in dist/ is uploaded to htdocs/.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2020',
    sourcemap: false,
    assetsDir: 'assets',
    // Never inline font files as data: URLs — the CSP allows fonts only from 'self' (review R-05).
    assetsInlineLimit: (file: string) => (/\.woff2?$/.test(file) ? false : undefined),
  },
});
