// /frontend/dicri-frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 🔑 SOLUCIÓN: Agrega esta línea para que el build sepa que la aplicación inicia en '/'
  base: './', 
})