import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
 base: '/Linux_commands_app/',
  // Например, если репозиторий называется linux-commands-app:
  // base: '/linux-commands-app/',
})