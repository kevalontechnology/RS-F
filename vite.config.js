import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Custom Vite plugin to enforce strict JavaScript MIME types on Windows environment
const fixMimeTypesPlugin = () => ({
  name: 'fix-mime-types',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || '';
      const originalSetHeader = res.setHeader;
      res.setHeader = function (name, value) {
        if (typeof name === 'string' && name.toLowerCase() === 'content-type') {
          if (/\.(js|jsx|mjs|ts|tsx)(\?.*)?$/.test(url) || url.includes('/src/') || url.includes('@vite')) {
            value = 'application/javascript; charset=utf-8';
          } else if (/\.css(\?.*)?$/.test(url)) {
            value = 'text/css; charset=utf-8';
          }
        }
        return originalSetHeader.call(this, name, value);
      };
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || '';
      const originalSetHeader = res.setHeader;
      res.setHeader = function (name, value) {
        if (typeof name === 'string' && name.toLowerCase() === 'content-type') {
          if (/\.(js|jsx|mjs|ts|tsx)(\?.*)?$/.test(url) || url.includes('/src/') || url.includes('@vite')) {
            value = 'application/javascript; charset=utf-8';
          } else if (/\.css(\?.*)?$/.test(url)) {
            value = 'text/css; charset=utf-8';
          }
        }
        return originalSetHeader.call(this, name, value);
      };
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
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false
      }
    }
  },
})
