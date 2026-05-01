import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    allowedHosts: ['38d350c4bd2a33.lhr.life', '.lhr.life', '.loca.lt', '.pinggy.io', '.serveo.net']
  }
})
