import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // o site é publicado na raiz do domínio (lucianobravo.com)
  base: '/',
  plugins: [react()],
});
