import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import globalData from '@csstools/postcss-global-data'
import customMedia from 'postcss-custom-media'
import lessMotion from './build/less-motion'

export default defineConfig({
  plugins: [react()],
  base: '/',
  css: {
    // Lets every style sheet use the names in breakpoints.css, such as @media (--mobile)
    postcss: {
      plugins: [globalData({ files: ['src/styles/breakpoints.css'] }), customMedia(), lessMotion()],
    },
  },
  build: {
    // Keep fonts as separate files so browsers only fetch the ones they need
    assetsInlineLimit: (file) => (file.endsWith('.woff2') || file.endsWith('.woff') ? false : undefined),
  },
  server: {
    port: 1337,
    strictPort: true,
    open: true,
  },
})
