import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // GitHub Pages sirve este sitio en /Portfolio/, no en la raíz del dominio.
  // Sin esto, todos los assets se piden desde la raíz y la página queda en blanco.
  base: '/Portfolio/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
