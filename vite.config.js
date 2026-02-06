import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/calculator/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
