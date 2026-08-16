import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Custom Vite plugin to enforce strict JavaScript MIME types on Windows environment
const fixMimeTypesPlugin = () => ({
  name: 'fix-mime-types',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || '';
      if (/\.(js|jsx|mjs|ts|tsx)(\?.*)?$/.test(url)) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      } else if (/\.css(\?.*)?$/.test(url)) {
        res.setHeader('Content-Type', 'text/css; charset=utf-8');
      }
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || '';
      if (/\.(js|jsx|mjs|ts|tsx)(\?.*)?$/.test(url)) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      } else if (/\.css(\?.*)?$/.test(url)) {
        res.setHeader('Content-Type', 'text/css; charset=utf-8');
      }
      next();
    });
  }
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), fixMimeTypesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
  },
})
