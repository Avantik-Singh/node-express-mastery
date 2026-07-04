import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Tailwind v4 setup = just add the plugin. No tailwind.config.js needed.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
