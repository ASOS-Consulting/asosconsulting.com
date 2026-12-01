import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// VITE_BASE defaults to "/" (custom domain / local). For the GitHub Pages project
// preview, the workflow sets VITE_BASE to "/asosconsulting.com/" via configure-pages.
const rawBase = process.env.VITE_BASE || '/'
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base,
})
