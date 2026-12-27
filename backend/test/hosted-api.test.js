import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../../api/quote.js';

function response() {
  return {
    headers: {}, code: 0, body: null,
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
  };
}
test('hosted API rejects reads and invalid submissions', async () => {
  const read = response();
  await handler({ method: 'GET' }, read);
  assert.equal(read.code, 405);
  const invalid = response();
  await handler({ method: 'POST', body: {} }, invalid);
  assert.equal(invalid.code, 400);
});
test('hosted API fails safely when database is not configured', async () => {
  const previous = process.env.DATABASE_URL;
  delete process.env.DATABASE_URL;
  try {
    const result = response();
    await handler({ method: 'POST', body: { name: 'Test', phone: '+919876543210', category: 'Digital Printing', product: 'Business Cards', finish: 'Matte', size: 'A4', quantity: 1, notes: '' } }, result);
    assert.equal(result.code, 503);
    assert.equal(result.body.error, 'Quote could not be saved');
  } finally {
    if (previous !== undefined) process.env.DATABASE_URL = previous;
  }
});
