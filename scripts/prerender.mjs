import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const FORBIDDEN_SNIPPETS = [
  'লোড হচ্ছে...',
  'Loading...',
  'AdminDashboard',
  'admin-dashboard',
  'students.easylearnquranbd.app',
  'firebase-applet-config',
];

function getRouteHtmlPath(routePath) {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  const relDir = routePath.replace(/^\/+|\/+$/g, '');
  return path.join(distDir, relDir, 'index.html');
}

function countH1(html) {
  const matches = html.match(/<h1(\s|>)/gi);
  return matches ? matches.length : 0;
}

async function run() {
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryPath}`);
  }

  const originalFetch = globalThis.fetch;
  let fetchCalls = 0;
  globalThis.fetch = (...args) => {
    fetchCalls += 1;
    const target = typeof args[0] === 'string' ? args[0] : args[0]?.url || 'unknown';
    throw new Error(`Unexpected network fetch during SSR prerender: ${target}`);
  };

  try {
    const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
    const { PUBLIC_ROUTES, injectRouteSeoHtml, renderRoute } = ssrModule;

    if (!Array.isArray(PUBLIC_ROUTES) || PUBLIC_ROUTES.length === 0) {
      throw new Error('PUBLIC_ROUTES export missing or empty in SSR bundle.');
    }

    const summary = [];

    for (const route of PUBLIC_ROUTES) {
      const htmlPath = getRouteHtmlPath(route.path);
      if (!fs.existsSync(htmlPath)) {
        throw new Error(`Missing client HTML template for route ${route.path}: ${htmlPath}`);
      }

      const bodyHtml = renderRoute(route.path);
      if (!bodyHtml || bodyHtml.trim().length < 200) {
        throw new Error(
          `Rendered HTML too short for route ${route.path} (${bodyHtml?.length ?? 0} chars)`
        );
      }

      const h1Count = countH1(bodyHtml);
      if (h1Count !== 1) {
        throw new Error(
          `Expected exactly 1 <h1> in prerendered route ${route.path}, found ${h1Count}`
        );
      }

      for (const forbidden of FORBIDDEN_SNIPPETS) {
        if (bodyHtml.includes(forbidden)) {
          throw new Error(
            `Forbidden snippet "${forbidden}" found in prerendered route ${route.path}`
          );
        }
      }

      if (route.path !== '/student-progress/' && /ELQBD-\d{4}/.test(bodyHtml)) {
        throw new Error(
          `Unexpected student ID pattern found in prerendered route ${route.path}`
        );
      }

      const templateHtml = fs.readFileSync(htmlPath, 'utf-8');
      const finalHtml = injectRouteSeoHtml(templateHtml, route, bodyHtml);
      fs.writeFileSync(htmlPath, finalHtml, 'utf-8');

      summary.push({
        route: route.path,
        bodyBytes: Buffer.byteLength(bodyHtml, 'utf-8'),
        h1Count,
      });
    }

    if (fetchCalls !== 0) {
      throw new Error(`Detected ${fetchCalls} network fetch calls during prerender.`);
    }

    const minBytes = Math.min(...summary.map((s) => s.bodyBytes));
    const maxBytes = Math.max(...summary.map((s) => s.bodyBytes));
    console.log(
      `[prerender] Successfully prerendered ${summary.length} routes (body bytes: min=${minBytes}, max=${maxBytes}, fetchCalls=${fetchCalls}).`
    );
  } finally {
    globalThis.fetch = originalFetch;
    if (fs.existsSync(ssrDir)) {
      fs.rmSync(ssrDir, { recursive: true, force: true });
    }
  }
}

run().catch((err) => {
  console.error('[prerender] FAILED:', err);
  process.exit(1);
});
