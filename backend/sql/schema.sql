CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL,
  name text NOT NULL,
  phone text NOT NULL,
  category text NOT NULL,
  product text NOT NULL,
  finish text NOT NULL,
  size text NOT NULL,
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 1000000),
  notes text NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS quotes_created_at_idx ON quotes (created_at DESC);
