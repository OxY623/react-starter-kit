import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite uses this file to configure development and production builds.
// The React plugin enables JSX and Fast Refresh for a quicker feedback loop.
export default defineConfig({
  plugins: [
    react({
      include: /\.[jt]sx?$/,
    }),
  ],
  root: 'src',
  publicDir: 'static',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './test/setup.js',
  },
});
