import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Vercel serves the app from the domain root; GitHub Pages serves it under /recoshare/.
  base: process.env.VERCEL ? '/' : '/recoshare/',
})
