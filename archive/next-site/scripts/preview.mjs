import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, sep, extname } from 'node:path';
import { preferredLocale, neutralPaths } from '../lib/locale-detection.mjs';
const root = resolve('out');
const port = Number(process.env.PORT || 3137);
const mime = { '.html': 'text/html; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
const securityHeaders = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Content-Security-Policy': "object-src 'none'; base-uri 'self'; form-action 'self'" };
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const neutral = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    if (neutralPaths.includes(neutral)) {
      const locale = preferredLocale(req.headers['accept-language'], req.headers.cookie);
      res.writeHead(307, { ...securityHeaders, Location: `/${locale}${neutral}${url.search}`, Vary: 'Accept-Language, Cookie', 'Cache-Control': 'private, no-store' }).end(); return;
    }
    if (new URL(req.url, 'http://localhost').pathname === '/_headers') { res.writeHead(404, securityHeaders).end(); return; }
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
    let path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (path !== root && !path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if ((await stat(path)).isDirectory()) path = resolve(path, 'index.html');
    const body = await readFile(path);
    const type = mime[extname(path)] || (path.endsWith('opengraph-image') ? 'image/png' : 'application/octet-stream');
    res.writeHead(200, { ...securityHeaders, 'Content-Type': type, ...(req.url.startsWith('/_next/static/') ? {'Cache-Control':'public, max-age=31536000, immutable'} : {'Cache-Control':'no-cache'}) });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404, { ...securityHeaders, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(await readFile(resolve(root, '404.html')).catch(() => 'Página no encontrada'));
  }
}).listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
