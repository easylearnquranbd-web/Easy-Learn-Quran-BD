import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {
  getRedirectTarget,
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

export default defineConfig(({ isSsrBuild }) => {
  const realFirebasePath = path.resolve(__dirname, 'src/firebase.ts');
  const ssrFirebasePath = path.resolve(__dirname, 'src/firebase.ssr.ts');

  const ssrFirebaseStubPlugin: Plugin = {
    name: 'ssr-firebase-stub',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (
        source === ssrFirebasePath ||
        importer === ssrFirebasePath ||
        !source.includes('firebase')
      ) {
        return null;
      }
      const resolved = await this.resolve(source, importer, {
        ...options,
        skipSelf: true,
      });
      if (
        resolved &&
        path.normalize(resolved.id.split('?')[0]) === path.normalize(realFirebasePath)
      ) {
        return ssrFirebasePath;
      }
      return null;
    },
  };

  return {
    plugins: [
      ...(isSsrBuild ? [ssrFirebaseStubPlugin] : []),
      react(),
      tailwindcss(),
      // Generates unique static SEO HTML pages for all 31 canonical routes,
      // writes dist/404.html and dist/sitemap.xml, enforces HTTP 301 redirects
      // (legacy slugs + non-trailing-slash -> trailing-slash), and returns real HTTP 404s.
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
          if (error || isSsrBuild) return;
          const distDir = path.resolve(__dirname, 'dist');
          const baseIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseIndexPath)) return;

          const templateHtml = fs.readFileSync(baseIndexPath, 'utf-8');

          for (const route of PUBLIC_ROUTES) {
            const routeHtml = injectRouteSeoHtml(templateHtml, route);
            if (route.path === '/') {
              fs.writeFileSync(baseIndexPath, routeHtml, 'utf-8');
            } else {
              const relDir = route.path.replace(/^\/+|\/+$/g, '');
              const routeDir = path.join(distDir, relDir);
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

            // 301 Redirect legacy slugs & non-trailing-slash URLs to canonical trailing-slash paths
            const redirectTarget = getRedirectTarget(rawPathname);
            if (redirectTarget && redirectTarget !== rawPathname) {
              res.statusCode = 301;
              res.setHeader('Location', redirectTarget);
              res.end();
              return;
            }

            const matchedRoute = getRouteByPath(normalizePathname(rawPathname));
            if (matchedRoute) {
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

            const redirectTarget = getRedirectTarget(rawPathname);
            if (redirectTarget && redirectTarget !== rawPathname) {
              res.statusCode = 301;
              res.setHeader('Location', redirectTarget);
              res.end();
              return;
            }

            const matchedRoute = getRouteByPath(normalizePathname(rawPathname));
            if (matchedRoute) {
              const relDir = matchedRoute.path.replace(/^\/+|\/+$/g, '');
              const targetHtml =
                matchedRoute.path === '/'
                  ? path.join(distDir, 'index.html')
                  : path.join(distDir, relDir, 'index.html');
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
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    build: isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (!id.includes('node_modules')) return undefined;
                if (id.includes('firebase/firestore') || id.includes('@firebase/firestore')) {
                  return 'vendor-firestore';
                }
                if (id.includes('firebase/auth') || id.includes('@firebase/auth')) {
                  return 'vendor-auth';
                }
                if (id.includes('firebase') || id.includes('@firebase')) {
                  return 'vendor-firebase';
                }
                if (id.includes('lucide-react')) {
                  return 'vendor-icons';
                }
                if (id.includes('react-dom') || id.includes('/react/')) {
                  return 'vendor-react';
                }
                return undefined;
              },
            },
          },
        },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
