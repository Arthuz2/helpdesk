import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const ROTAS_DA_API_SEM_ARQUIVOS_DO_FRONT = String.raw`^/api(?!.*\.tsx?(\?|$))`;

export default defineConfig({
  root: 'client',
  plugins: [react()],
  build: {
    outDir: '../build/client',
    emptyOutDir: true,
  },
  server: {
    proxy: {
      [ROTAS_DA_API_SEM_ARQUIVOS_DO_FRONT]: 'http://localhost:3000',
    },
  },
});
