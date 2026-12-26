import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { products } = await vite.ssrLoadModule('/src/data/products.js');
  assert.equal(products.length, 49);
  for (const product of products) assert.ok(existsSync(path.join(root, 'public', product.img)), product.name + ' image missing');
  for (const name of ['Header', 'Hero', 'Catalog', 'About', 'Quote', 'Contact', 'Footer']) {
    const component = (await vite.ssrLoadModule('/src/components/' + name + '.jsx')).default;
    const html = renderToString(React.createElement(component, { onQuote() {} }));
    assert.ok(html.length > 100, name + ' did not render');
    if (name === 'Catalog') assert.equal((html.match(/<article/g) || []).length, 49);
    console.log(name + ' rendered');
  }
} finally {
  await vite.close();
}
