import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Makes `npm run preview` behave like Vercel with cleanUrls: prerendered pages
// are served by path (/work/medicare → work/medicare.html) and any other page
// request gets 404.html with a 404 status.
function previewLikeVercel() {
  return {
    name: 'preview-like-vercel',
    configurePreviewServer(server) {
      const outDir = resolve(server.config.root, server.config.build.outDir);
      const notFoundPage = resolve(outDir, '404.html');
      // Returning a function adds the middleware after Vite's own file and HTML handling.
      return () => {
        server.middlewares.use((req, res, next) => {
          const wantsHtml = (req.headers.accept || '').includes('text/html');
          const { pathname } = new URL(req.url, 'http://localhost');
          if (!wantsHtml || !existsSync(notFoundPage)) return next();
          const file = (path) => existsSync(resolve(outDir, `.${decodeURIComponent(path)}`));
          if (pathname.endsWith('.html') && file(pathname)) return next();
          // trailingSlash: false — /work/medicare/ redirects to /work/medicare.
          if (pathname.length > 1 && pathname.endsWith('/') && file(`${pathname.slice(0, -1)}.html`)) {
            res.statusCode = 308;
            res.setHeader('Location', pathname.slice(0, -1));
            return res.end();
          }
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(readFileSync(notFoundPage));
        });
      };
    },
  };
}

export default defineConfig(({ isPreview }) => ({
  plugins: [react(), previewLikeVercel()],
  // The dev server answers every path with index.html and the client renders
  // the route. Preview serves only the prerendered files, as production does.
  appType: isPreview ? 'mpa' : 'spa',
}));
