import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  getRouteByPath,
  normalizePathname,
  PUBLIC_ROUTES,
} from './src/seo/routes';
import {
  build404Html,
  buildSitemapXml,
  injectRouteSeoHtml,
} from './src/seo/staticHtml';

const SAFE_INTERNAL_PREFIXES = ['/@', '/__', '/src/', '/node_modules/', '/assets/'];

function isSafeChildFile(baseDir: string, urlPathname: string): boolean {
  if (!urlPathname || urlPathname === '/') return false;
  const rel = urlPathname.replace(/^\/+/, '');
  const resolved = path.resolve(baseDir, rel);
  if (!resolved.startsWith(baseDir + path.sep)) return false;
  return fs.existsSync(resolved) && fs.statSync(resolved).isFile();
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates unique static SEO HTML pages for every valid public route,
      // writes dist/404.html and dist/sitemap.xml, and enforces real HTTP 404s
      // + XML content-type headers in dev and preview servers.
      {
        name: 'seo-pages-and-404',
        transformIndexHtml: {
          order: 'post',
          handler(html, ctx) {
            const rawUrl = ctx.originalUrl || '/';
            const route = getRouteByPath(rawUrl);
            if (route) {
              return injectRouteSeoHtml(html, route);
            }
            return html;
          },
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) return;

          const templateHtml = fs.readFileSync(baseIndexPath, 'utf-8');

          for (const route of PUBLIC_ROUTES) {
            const routeHtml = injectRouteSeoHtml(templateHtml, route);
            if (route.path === '/') {
              fs.writeFileSync(baseIndexPath, routeHtml, 'utf-8');
            } else {
              const routeDir = path.join(distDir, route.path.slice(1));
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
            }
          }

          fs.writeFileSync(path.join(distDir, '404.html'), build404Html(templateHtml), 'utf-8');
          fs.writeFileSync(path.join(distDir, 'sitemap.xml'), buildSitemapXml(getTodayIso()), 'utf-8');
        },
        configureServer(server) {
          const publicDir = path.resolve(__dirname, 'public');
          const rootIndexPath = path.resolve(__dirname, 'index.html');

          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url || '/';
            const rawPathname = rawUrl.split('?')[0];

            if (rawPathname === '/sitemap.xml') {
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              next();
              return;
            }
            if (rawPathname === '/robots.txt') {
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              next();
              return;
            }

            if (req.method !== 'GET' && req.method !== 'HEAD') {
              next();
              return;
            }

            if (SAFE_INTERNAL_PREFIXES.some((prefix) => rawPathname.startsWith(prefix))) {
              next();
              return;
            }

            if (isSafeChildFile(publicDir, rawPathname)) {
              next();
              return;
            }

            const normalized = normalizePathname(rawPathname);
            const matchedRoute = getRouteByPath(normalized);

            if (matchedRoute) {
              // Redirect trailing-slash sub-route (e.g. /courses/ -> /courses) to avoid duplicate URLs
              if (rawPathname.length > 1 && rawPathname.endsWith('/')) {
                res.statusCode = 301;
                res.setHeader('Location', matchedRoute.path);
                res.end();
                return;
              }
              next();
              return;
            }

            // Never intercept non-HTML asset/module requests
            const accept = String(req.headers.accept || '');
            const hasFileExt = /\.[a-z0-9]{2,8}$/i.test(rawPathname);
            if (hasFileExt || (accept && !accept.includes('text/html') && !accept.includes('*/*'))) {
              next();
              return;
            }

            // Return real HTTP 404 with branded 404.html instead of homepage
            const template = fs.existsSync(rootIndexPath)
              ? fs.readFileSync(rootIndexPath, 'utf-8')
              : '<!doctype html><html><body><h1>404 - Page Not Found</h1></body></html>';
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('X-Robots-Tag', 'noindex, nofollow');
            res.end(build404Html(template));
          });
        },
        configurePreviewServer(server) {
          const distDir = path.resolve(__dirname, 'dist');

          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url || '/';
            const rawPathname = rawUrl.split('?')[0];

            if (rawPathname === '/sitemap.xml') {
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              next();
              return;
            }
            if (rawPathname === '/robots.txt') {
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              next();
              return;
            }

            if (req.method !== 'GET' && req.method !== 'HEAD') {
              next();
              return;
            }

            if (isSafeChildFile(distDir, rawPathname)) {
              next();
              return;
            }

            const normalized = normalizePathname(rawPathname);
            const matchedRoute = getRouteByPath(normalized);

            if (matchedRoute) {
              if (rawPathname.length > 1 && rawPathname.endsWith('/')) {
                res.statusCode = 301;
                res.setHeader('Location', matchedRoute.path);
                res.end();
                return;
              }
              const targetHtml =
                matchedRoute.path === '/'
                  ? path.join(distDir, 'index.html')
                  : path.join(distDir, matchedRoute.path.slice(1), 'index.html');
              if (fs.existsSync(targetHtml)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(fs.readFileSync(targetHtml, 'utf-8'));
                return;
              }
              next();
              return;
            }

            const notFoundPath = path.join(distDir, '404.html');
            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('X-Robots-Tag', 'noindex, nofollow');
            if (fs.existsSync(notFoundPath)) {
              res.end(fs.readFileSync(notFoundPath, 'utf-8'));
            } else {
              res.end('404 - Page Not Found');
            }
          });
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
