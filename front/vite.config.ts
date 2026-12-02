import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Em desenvolvimento, /api é encaminhado ao backend ASP.NET. Assim o front fica na mesma
// origem da API e consegue ler o Content-Disposition (o CORS do backend não expõe esse header).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': { target: env.API_PROXY_TARGET ?? 'http://localhost:5067', changeOrigin: true },
      },
    },
  };
});
