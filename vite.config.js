import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    assetsInlineLimit: 2048,
    // nothing to leak: no source maps ship with the build
    sourcemap: false,
  },
})
