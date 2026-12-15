import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? 'site');
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';
const types = {
  html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8',
  js: 'text/javascript; charset=utf-8', jpg: 'image/jpeg', png: 'image/png',
  webp: 'image/webp', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8',
  xml: 'application/xml; charset=utf-8',
};

const server = createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = path.endsWith('/') ? path + 'index.html' : path;
    const file = join(root, relative);
    if (!file.startsWith(root + sep)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    const body = await readFile(file);
    response.writeHead(200, {
      'Content-Type': types[file.split('.').pop()] ?? 'application/octet-stream',
      'Cache-Control': 'no-cache',
    }).end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    const status = error instanceof URIError ? 400 : 404;
    response.writeHead(status).end(status === 400 ? 'Bad request' : 'Page not found');
  }
});

const urlHost = host.includes(':') ? `[${host}]` : host;
server.listen(port, host, () => console.log(`Preview running at http://${urlHost}:${port}`));
