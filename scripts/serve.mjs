// Zero-dependency local preview server that mirrors Cloudflare's clean URLs.
// Usage: node scripts/serve.mjs [port]  ->  http://localhost:4321
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const port = Number(process.argv[2]) || 4321;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain', '.json': 'application/json', '.mp4': 'video/mp4' };

const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let p = normalize(join(root, url)).replace(/\/$/, '');
  if (!p.startsWith(root.replace(/\/$/, ''))) { res.writeHead(403).end(); return; }
  const candidates = [p, `${p}.html`, join(p, 'index.html')];
  for (const c of candidates) {
    if (await exists(c)) {
      res.writeHead(200, { 'content-type': types[extname(c)] || 'application/octet-stream' });
      res.end(await readFile(c));
      return;
    }
  }
  res.writeHead(404, { 'content-type': types['.html'] });
  res.end(await readFile(join(root, '404.html')));
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));
