import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base so the built site works from any host/sub-path (Vercel, Netlify, GitHub Pages, ...).
  base: './',
});
