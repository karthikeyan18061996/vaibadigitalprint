import http from 'node:http';
import { appendFile, mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.resolve(root, '../frontend/dist');
const storage = process.env.VAIBA_STORAGE_DIR ? path.resolve(process.env.VAIBA_STORAGE_DIR) : root;
const dataDir = path.join(storage, 'data');
const logDir = path.join(storage, 'logs');
const port = Number(process.env.PORT || 3001);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}
async function log(event, id) {
  try {
    await mkdir(logDir, { recursive: true });
    await appendFile(path.join(logDir, 'server.log'), JSON.stringify({ time: new Date().toISOString(), event, id }) + '\n');
  } catch (error) { console.error('Could not write server log:', error.message); }
}
async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (Buffer.byteLength(body) > 16384) throw new Error('Request too large');
  }
  return JSON.parse(body);
}
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/quote' && req.method === 'POST') {
      let input;
      try { input = await readBody(req); } catch { return json(res, 400, { error: 'Invalid request body' }); }
      if (!input || typeof input !== 'object' || Array.isArray(input)) return json(res, 400, { error: 'Invalid quote' });
      const limits = { name: 120, phone: 30, category: 80, product: 120, finish: 120, size: 120, notes: 2000 };
      const quote = {};
      for (const [key, limit] of Object.entries(limits)) {
        if (input[key] != null && typeof input[key] !== 'string') return json(res, 400, { error: 'Invalid fields' });
        quote[key] = (input[key] || '').trim();
        if (quote[key].length > limit || (key !== 'notes' && !quote[key])) return json(res, 400, { error: 'Missing or oversized fields' });
      }
      const quantity = Number(input.quantity);
      if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000000 || !/^[+\d\s().-]{7,30}$/.test(quote.phone) || quote.phone.replace(/\D/g, '').length < 7)
        return json(res, 400, { error: 'Invalid phone or quantity' });
      const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...quote, quantity };
      await mkdir(dataDir, { recursive: true });
      await appendFile(path.join(dataDir, 'quotes.jsonl'), JSON.stringify(record) + '\n', { mode: 0o600 });
      await log('quote_saved', record.id);
      return json(res, 201, { id: record.id });
    }
    if (url.pathname.startsWith('/api/')) return json(res, 404, { error: 'Not found' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed' });
    const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html';
    const file = path.resolve(dist, relative);
    if (!file.startsWith(dist + path.sep)) return json(res, 403, { error: 'Forbidden' });
    try {
      if (!(await stat(file)).isFile()) throw new Error('Not a file');
      const content = await readFile(file);
      res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
      return res.end(req.method === 'HEAD' ? undefined : content);
    } catch { return json(res, 404, { error: 'Build the frontend or check the requested file' }); }
  } catch (error) {
    console.error(error.message);
    if (!res.headersSent) json(res, 500, { error: 'Unable to process request' });
    else res.end();
  }
});
server.listen(port, process.env.HOST || '127.0.0.1', () => console.log(`VAIBA backend listening on http://127.0.0.1:${server.address().port}`));
