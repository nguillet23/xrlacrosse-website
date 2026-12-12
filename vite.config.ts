import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base: the one-page site works at a GitHub Pages project path
  // (/xrlacrosse-website/), at a root domain, and from Lighthouse's local server.
  base: './',
  plugins: [react()],
});
