import * as path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const PORT = `${env.VITE_PORT ?? '3000'}`;
  return {
    plugins: [react()],
    base: env.VITE_BASE_URL ? `${env.VITE_BASE_URL}` : "/",
    resolve: {
      alias: {
        src: path.resolve(__dirname, './src'),
      },
    },
    preview: {
      host: '0.0.0.0',
      port: env.VITE_PORT ? parseInt(env.VITE_PORT) : 3000,
      open: false,
      allowedHosts: true,
    },
    server: {
      port: Number(PORT) || 8888,
      host: '0.0.0.0',
      strictPort: true,
    },
  };
});
