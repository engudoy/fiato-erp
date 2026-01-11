
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Gun.js expects 'global' to exist
    global: 'window',
  },
  server: { 
    port: 3000 
  },
  build: { 
    outDir: 'dist' 
  }
});
