import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: { port: 5179, strictPort: true, watch: { usePolling: true, interval: 500 } },
})
