import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { // allows any frontend calls to '/api/*' to be auto forwarded to 'http://localhost:3001'
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  },
  test: {
    environment: 'jsdom', // simulated DOM
    globals: true, // clean up test
  }
})
