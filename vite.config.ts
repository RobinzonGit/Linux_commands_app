import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/linux-commands-app/',
  // Например, если репозиторий называется linux-commands-app:
  // base: '/linux-commands-app/',
})