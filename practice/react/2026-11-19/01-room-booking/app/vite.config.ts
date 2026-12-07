import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5177,
    strictPort: true,
    fs: {
      allow: [fileURLToPath(new URL('../', import.meta.url))],
    },
    watch: {
      usePolling: true,
      interval: 500,
    },
  },
})
