import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// In dev, /api is forwarded to the Express server (npm run dev inside /server)
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:5000' } },
})
