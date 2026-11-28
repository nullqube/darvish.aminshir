import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        product: resolve(__dirname, 'product.html'),
        contactus: resolve(__dirname, 'contactus.html'),
        shop: resolve(__dirname, 'shop.html'),
        aboutus: resolve(__dirname, 'aboutus.html'),
      }
    }
  }
})