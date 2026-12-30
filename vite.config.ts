import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use './' so all assets resolve correctly on GitHub Pages subpaths and custom domains.
// If you prefer an explicit repo path, change this to '/<your-repo-name>/'.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    sourcemap: false,
  },
});
