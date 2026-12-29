import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the same build works at a user site root or at /<repo>/ on GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 1500,
  },
});
