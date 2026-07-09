import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  logLevel: 'error', // Suppress warnings, only show errors
  plugins: [react()],
  resolve: {
    alias: {
      // The '@' -> /src alias was previously provided by the Base44 Vite plugin.
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
