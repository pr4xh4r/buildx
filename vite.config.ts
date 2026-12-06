import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/buildx-web/' : '/',
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 4002,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 4176,
    strictPort: true,
  },
});
