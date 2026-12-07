import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  server: {
    proxy: {
      //перехватываем запросы с бэкенда 
      '/api':{
        //перенаправляем их на Gateway 
        target: 'http://localhost:8080',
        //чтобы возвращало json
        changeOrigin: true,
      }
    }
  }
})
