import { defineConfig } from 'vite';

// Static build for InfinityFree: everything in dist/ is uploaded to htdocs/.
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2020',
    sourcemap: false,
    assetsDir: 'assets',
  },
});
