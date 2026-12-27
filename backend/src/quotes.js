import { randomUUID } from 'node:crypto';

export function createQuote(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid quote');
  const limits = { name: 120, phone: 30, category: 80, product: 120, finish: 120, size: 120, notes: 2000 };
  const quote = {};
  for (const [key, limit] of Object.entries(limits)) {
    if (input[key] != null && typeof input[key] !== 'string') throw new Error('Invalid fields');
    quote[key] = (input[key] || '').trim();
    if (quote[key].length > limit || (key !== 'notes' && !quote[key])) throw new Error('Missing or oversized fields');
  }
  const quantity = Number(input.quantity);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000000 || !/^[+\d\s().-]{7,30}$/.test(quote.phone) || quote.phone.replace(/\D/g, '').length < 7)
    throw new Error('Invalid phone or quantity');
  return { id: randomUUID(), createdAt: new Date().toISOString(), ...quote, quantity };
}
