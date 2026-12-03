import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // three.js is lazy-loaded by the hero (~740 KB, its own chunk), so the default 500 KB warning is noise
  build: { chunkSizeWarningLimit: 800 },
})
