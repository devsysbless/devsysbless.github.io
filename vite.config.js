import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { CAREER_START_YEAR } from './src/data/experience.js'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// Isi %CAREER_START_YEAR% di index.html (deskripsi untuk Google & preview link) saat build
const careerStartInHtml = {
  name: 'career-start-year',
  transformIndexHtml: (html) => html.replaceAll('%CAREER_START_YEAR%', String(CAREER_START_YEAR)),
}

// devsysbless.github.io adalah "user site", jadi base cukup '/'
export default defineConfig({
  plugins: [react(), careerStartInHtml],
  base: '/',
  build: {
    // Dua halaman: website utama (/) dan dashboard monitor (/admin/)
    rollupOptions: {
      input: {
        main: page('./index.html'),
        admin: page('./admin/index.html'),
      },
    },
  },
})
