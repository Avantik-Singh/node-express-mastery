import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // In module 14, requests to /api are forwarded to your Express server:
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
