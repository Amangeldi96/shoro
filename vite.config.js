import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Listen on the local network too, so a phone on the same Wi-Fi can open the dev site.
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  build: {
    // Ship only minified code: no source maps, so the original files can't be rebuilt in dev tools.
    sourcemap: false,
    minify: true,
    // three.js alone is ~600 kB; that's expected, don't warn about it.
    chunkSizeWarningLimit: 900,
  },
})
