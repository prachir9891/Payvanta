import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { inquiries } from './server/inquiries.js'

function register(server) {
  server.middlewares.use('/api/inquiries', inquiries)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: 'payvanta-inquiries', configureServer: register, configurePreviewServer: register },
  ],
})
