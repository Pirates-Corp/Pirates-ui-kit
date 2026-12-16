import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// Docs site for the UI kit. It lives outside `src/`, so nothing here is part
// of the library bundle.
const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  base: './',
  plugins: [react()],
  resolve: {
    alias: [
      // Examples import from the package name, exactly as consumers would.
      {
        find: /^pirates-ui-kit$/,
        replacement: resolve(root, '../src/index.tsx'),
      },
    ],
  },
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api', 'import'],
      },
    },
  },
  build: {
    outDir: resolve(root, '../dist-docs'),
    emptyOutDir: true,
  },
});
