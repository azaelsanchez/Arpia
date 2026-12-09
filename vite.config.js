import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Solo en local (npm run dev): /api/instagram no existe aquí, así que se pide
    // a la web publicada para ver las fotos reales. No afecta al build de producción.
    proxy: {
      '/api': {
        target: 'https://www.arpiatattoo.com',
        changeOrigin: true,
      },
    },
  },
})
