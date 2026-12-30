import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O YouTube recusa vídeos em páginas abertas por IP (erro 150). No servidor local, 127.0.0.1 leva para localhost.
const abrirPorLocalhost = {
  name: 'abrir-por-localhost',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [host, porta] = (req.headers.host || '').split(':');
      if (host !== '127.0.0.1' || !(req.headers.accept || '').includes('text/html')) return next();
      res.writeHead(302, { Location: `http://localhost${porta ? `:${porta}` : ''}${req.url}` });
      return res.end();
    });
  },
};

export default defineConfig({ plugins: [react(), abrirPorLocalhost] });
