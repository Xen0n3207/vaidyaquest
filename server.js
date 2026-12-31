import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const DIST_DIR = path.join(__dirname, 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.glb', '.gltf']);

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request: malformed URL encoding');
    return;
  }

  if (urlPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', app: 'vaidyaquest-v2' }));
    return;
  }

  const safePath = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DIST_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stat) => {
    const target = (!err && stat.isFile()) ? resolved : path.join(DIST_DIR, 'index.html');
    const ext = path.extname(target).toLowerCase();
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const useGzip = COMPRESSIBLE.has(ext) && /\bgzip\b/i.test(acceptEncoding);

    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': (ext === '.html' || path.basename(target) === 'sw.js') ? 'no-cache' : ext === '.glb' ? 'public, max-age=604800, immutable' : 'public, max-age=86400',
      'Vary': 'Accept-Encoding'
    };
    if (useGzip) headers['Content-Encoding'] = 'gzip';

    res.writeHead(200, headers);
    const stream = fs.createReadStream(target);
    stream.on('error', () => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    if (useGzip) {
      stream.pipe(zlib.createGzip({ level: ext === '.glb' ? 4 : 6 })).pipe(res);
    } else {
      stream.pipe(res);
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`VaidyaQuest v2 running at http://localhost:${PORT}`);
});
