import { readFile, mkdir, writeFile, rename, unlink } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { createWorkbook } from './workbook.mjs';

const backend = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storage = process.env.VAIBA_STORAGE_DIR ? path.resolve(process.env.VAIBA_STORAGE_DIR) : backend;
const input = path.join(storage, 'data', 'quotes.jsonl');
const output = path.resolve(process.argv[2] || path.join(storage, 'exports', 'quotes-latest.xlsx'));
try {
  if (path.extname(output).toLowerCase() !== '.xlsx') throw new Error('Output must have an .xlsx extension');
  const content = await readFile(input, 'utf8');
  const quotes = content.split(/\r?\n/).filter(line => line.trim()).map((line, index) => {
    try {
      const value = JSON.parse(line);
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error();
      return value;
    } catch { throw new Error('Invalid quote record at nonempty line ' + (index + 1) + '. Export stopped.'); }
  });
  const workbook = createWorkbook(quotes);
  await mkdir(path.dirname(output), { recursive: true });
  const temporary = output + '.' + randomUUID() + '.tmp';
  try {
    await writeFile(temporary, workbook, { mode: 0o600 });
    await rename(temporary, output);
  } finally { await unlink(temporary).catch(() => {}); }
  console.log(`Exported ${quotes.length} quotes to ${output}`);
} catch (error) {
  console.error('Excel export failed:', error.message);
  process.exitCode = 1;
}
