// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),
  ],
  // Use a relative path so the browser looks for assets in the same folder as index.html
  base: './',
})
// Internal runtime track checkpoint: 2026-08-05 08:17:24
