import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateRawSync } from 'node:zlib';
import { createWorkbook } from '../scripts/workbook.mjs';

test('workbook contains escaped text and numeric quantity without formulas', () => {
  const file = createWorkbook([{ name: '=SUM(A1:A2)', notes: 'A & B < C', quantity: 12, phone: '+919876543210' }]);
  const entries = new Map();
  let offset = 0;
  while (file.readUInt32LE(offset) === 0x04034b50) {
    const size = file.readUInt32LE(offset + 18);
    const nameLength = file.readUInt16LE(offset + 26);
    const extraLength = file.readUInt16LE(offset + 28);
    const name = file.subarray(offset + 30, offset + 30 + nameLength).toString();
    const start = offset + 30 + nameLength + extraLength;
    entries.set(name, inflateRawSync(file.subarray(start, start + size)).toString());
    offset = start + size;
  }
  assert.ok(entries.has('[Content_Types].xml'));
  const sheet = entries.get('xl/worksheets/sheet1.xml');
  assert.match(sheet, /t="inlineStr"><is><t xml:space="preserve">=SUM\(A1:A2\)/);
  assert.match(sheet, /A &amp; B &lt; C/);
  assert.match(sheet, /<c r="I2"><v>12<\/v><\/c>/);
  assert.doesNotMatch(sheet, /<f[ >]/);
});
