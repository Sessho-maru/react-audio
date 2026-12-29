import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // music-metadata가 파서를 dynamic import로 불러오므로 Worker도 ES 모듈로 번들 (기본값 iife는 code-splitting 불가)
  worker: {
    format: 'es',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@styled-system': fileURLToPath(new URL('./styled-system', import.meta.url)),
    },
  },
});
