import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1', port: 5173, strictPort: true, open: process.env.VAIBA_OPEN_BROWSER === '1', proxy: { '/api': 'http://127.0.0.1:3001' } },
});
