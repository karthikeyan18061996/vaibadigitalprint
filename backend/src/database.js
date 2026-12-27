import pg from 'pg';

let pool;
export function getDatabase() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured');
  if (!pool) pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 10000, idleTimeoutMillis: 10000, allowExitOnIdle: true });
  return pool;
}
export async function saveQuote(quote) {
  await getDatabase().query(
    'INSERT INTO quotes (id, created_at, name, phone, category, product, finish, size, quantity, notes) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)',
    [quote.id, quote.createdAt, quote.name, quote.phone, quote.category, quote.product, quote.finish, quote.size, quote.quantity, quote.notes]
  );
}
