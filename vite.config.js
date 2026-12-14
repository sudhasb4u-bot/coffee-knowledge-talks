import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/coffee-knowledge-talks/',
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        plant: resolve(__dirname, 'plant.html'),
        agriculture: resolve(__dirname, 'agriculture.html'),
        process: resolve(__dirname, 'process.html'),
        about: resolve(__dirname, 'about.html'),
        videos: resolve(__dirname, 'videos.html'),
      },
    },
  },
})
