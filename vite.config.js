import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // relative paths so the site works at github.io/muskan-engagement/ and anywhere else
  base: './',
  server: { host: true },
})
