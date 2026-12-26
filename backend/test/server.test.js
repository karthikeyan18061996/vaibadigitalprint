import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('quote API validates and saves requests privately', async () => {
  const storage = await mkdtemp(path.join(os.tmpdir(), 'vaiba-test-'));
  const child = spawn(process.execPath, ['src/server.js'], {
    cwd: new URL('..', import.meta.url),
    env: { ...process.env, PORT: '0', HOST: '127.0.0.1', VAIBA_STORAGE_DIR: storage },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  try {
    const port = await new Promise((resolve, reject) => {
      child.stdout.on('data', chunk => {
        const match = String(chunk).match(/127\.0\.0\.1:(\d+)/);
        if (match) resolve(match[1]);
      });
      child.once('error', reject);
      child.once('exit', code => reject(new Error('Server exited: ' + code)));
    });
    const url = 'http://127.0.0.1:' + port + '/api/quote';
    const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    assert.equal((await post({})).status, 400);
    const response = await post({ name: 'Test Customer', phone: '+91 98400 00000', category: 'Digital Printing', product: 'Business Cards', finish: 'Matte', size: 'A4', quantity: '500', notes: '' });
    assert.equal(response.status, 201);
    const { id } = await response.json();
    const saved = JSON.parse((await readFile(path.join(storage, 'data', 'quotes.jsonl'), 'utf8')).trim());
    assert.equal(saved.id, id);
    assert.equal(saved.quantity, 500);
    const log = await readFile(path.join(storage, 'logs', 'server.log'), 'utf8');
    assert.ok(log.includes(id));
    assert.ok(!log.includes('Test Customer'));
    assert.equal((await fetch('http://127.0.0.1:' + port + '/api/unknown')).status, 404);
  } finally {
    child.kill();
    await new Promise(resolve => child.exitCode !== null ? resolve() : child.once('exit', resolve));
    await rm(storage, { recursive: true, force: true });
  }
});
