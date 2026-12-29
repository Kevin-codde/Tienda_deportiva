import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El proxy evita CORS y traduce /api/... a las rutas reales del backend
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});
