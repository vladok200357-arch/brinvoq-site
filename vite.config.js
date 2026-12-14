import { defineConfig } from 'vite';
import { routes } from './src/render.js';
import { resolve } from 'node:path';

export default defineConfig({
  appType: 'mpa',
  base: process.env.BASE_PATH || '/',
  build: { rollupOptions: { input: routes.map(route => resolve(route.path === '/404/' ? '404.html' : `.${route.path}index.html`)) } },
  server: { port: 5173, strictPort: true, fs: { deny: ['.env', '.env.*', '**/.git/**', '**/legal/**', '**/docs/**', '**/artifacts/**'] } },
  preview: { port: 4173, strictPort: true },
});
