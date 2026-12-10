import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { build404Html, buildBoardMapHtml, resolveProjectRoot, saveStaticPages } from './build';
import { getBoardsCatalog } from './data/boards';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

function sendJson(res: http.ServerResponse, status: number, payload: unknown): void {
  const body = Buffer.from(JSON.stringify(payload), 'utf-8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function sendHtml(res: http.ServerResponse, status: number, html: string): void {
  const body = Buffer.from(html, 'utf-8');
  res.writeHead(status, {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Length': String(body.length),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

export function createBoardMapServer(rootDir = resolveProjectRoot()): http.Server {
  const boards = getBoardsCatalog();
  const boardById = new Map(boards.map((b) => [b.id, b]));

  return http.createServer((req, res) => {
    const method = req.method || 'GET';
    if (method !== 'GET' && method !== 'HEAD') {
      sendJson(res, 405, { error: 'Method Not Allowed' });
      return;
    }

    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/' || pathname === '/index.html') {
      sendHtml(res, 200, buildBoardMapHtml(rootDir));
      return;
    }

    if (pathname === '/api/health') {
      sendJson(res, 200, { ok: true, app: 'Board Map', runtime: 'TypeScript', boards: boards.length });
      return;
    }

    if (pathname === '/api/boards') {
      sendJson(res, 200, { boards });
      return;
    }

    if (pathname.startsWith('/api/boards/')) {
      const id = pathname.slice('/api/boards/'.length);
      const found = boardById.get(id);
      if (!found) {
        sendJson(res, 404, { error: `Unknown board '${id}'` });
        return;
      }
      sendJson(res, 200, found);
      return;
    }

    const safeRel = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '').replace(/^[/\\]+/, '');
    const candidate = path.resolve(rootDir, safeRel);
    if (safeRel && candidate.startsWith(rootDir) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      const ext = path.extname(candidate).toLowerCase();
      const data = fs.readFileSync(candidate);
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Content-Length': String(data.length),
      });
      res.end(data);
      return;
    }

    sendHtml(res, 404, build404Html());
  });
}

if (require.main === module) {
  const args = process.argv.slice(2);
  let host = '127.0.0.1';
  let port = 8080;
  let buildOnly = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--host' && args[i + 1]) host = args[++i];
    else if (args[i] === '--port' && args[i + 1]) port = Number(args[++i]) || 8080;
    else if (args[i] === '--build-only') buildOnly = true;
  }

  const rootDir = resolveProjectRoot();
  saveStaticPages(rootDir);

  if (!buildOnly) {
    const server = createBoardMapServer(rootDir);
    server.listen(port, host, () => {
      console.log(`Board Map (TypeScript) running at http://${host}:${port}`);
    });
  }
}
