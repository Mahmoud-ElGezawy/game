import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base URL:
// الريبو: Mahmoud-ElGezawy/game  >>  base لازم يكون '/game/'
const base = '/game/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist'
  }
});

