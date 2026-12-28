// Lokal server, der svarer som GitHub Pages: filen, mappens index.html, eller 404.html med status 404.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROD = normalize(join(fileURLToPath(import.meta.url), '../..'));
const TYPER = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };

export async function startServer() {
  const server = createServer(async (req, res) => {
    let fil = join(ROD, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    let status = 200;
    try {
      if ((await stat(fil)).isDirectory()) fil = join(fil, 'index.html');
      await stat(fil);
    } catch { fil = join(ROD, '404.html'); status = 404; }
    res.writeHead(status, { 'content-type': TYPER[extname(fil)] ?? 'application/octet-stream' });
    res.end(await readFile(fil));
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  return { adresse: `http://127.0.0.1:${server.address().port}`, luk: () => new Promise((ok) => server.close(ok)) };
}
