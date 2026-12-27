import { mkdir, writeFile, rename, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { getDatabase } from '../src/database.js';
import { createWorkbook } from './workbook.mjs';

const backend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(backend, '.env.local');
if (existsSync(envFile)) process.loadEnvFile(envFile);
const storage = process.env.VAIBA_STORAGE_DIR ? path.resolve(process.env.VAIBA_STORAGE_DIR) : backend;
const output = path.join(storage, 'exports', 'quotes-database.xlsx');
let pool;
let temporary;
try {
  pool = getDatabase();
  const { rows } = await pool.query('SELECT id, created_at AS "createdAt", name, phone, category, product, finish, size, quantity, notes FROM quotes ORDER BY created_at DESC');
  const quotes = rows.map(row => ({ ...row, createdAt: row.createdAt.toISOString() }));
  await mkdir(path.dirname(output), { recursive: true });
  temporary = output + '.' + randomUUID() + '.tmp';
  await writeFile(temporary, createWorkbook(quotes), { mode: 0o600 });
  await rename(temporary, output);
  console.log(`Exported ${quotes.length} quotes to ${output}`);
} catch (error) {
  console.error('Database export failed:', error.message);
  process.exitCode = 1;
} finally {
  if (temporary) await unlink(temporary).catch(() => {});
  if (pool) await pool.end();
}
