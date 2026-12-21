import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { copyFileSync, mkdirSync } from 'node:fs'

// GitHub Pages has no SPA fallback: emit index.html copies for client routes.
const spaFallback = () => ({
  name: 'spa-fallback',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
    mkdirSync('dist/travel', { recursive: true })
    copyFileSync('dist/index.html', 'dist/travel/index.html')
  },
})

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), spaFallback()],
})
