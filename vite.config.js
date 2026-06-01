import { defineConfig } from 'vite'

// App estática mínima: la web es un único index.html autocontenido.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    host: true,
    port: 5173
  }
})
