import { createQuote } from '../backend/src/quotes.js';
import { saveQuote } from '../backend/src/database.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  let quote;
  try {
    if (Buffer.byteLength(JSON.stringify(req.body ?? {})) > 16384) throw new Error('Request too large');
    quote = createQuote(req.body);
  } catch {
    return res.status(400).json({ error: 'Invalid quote' });
  }
  try {
    await saveQuote(quote);
    console.info(JSON.stringify({ event: 'quote_saved', id: quote.id }));
    return res.status(201).json({ id: quote.id });
  } catch {
    console.error(JSON.stringify({ event: 'quote_save_failed' }));
    return res.status(503).json({ error: 'Quote could not be saved' });
  }
}
