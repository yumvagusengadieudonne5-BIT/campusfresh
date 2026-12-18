CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  normalized_name text NOT NULL,
  normalized_phone text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (normalized_name, normalized_phone)
);

CREATE TABLE IF NOT EXISTS orders (
  id text PRIMARY KEY,
  customer_id uuid NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  service_id text NOT NULL,
  service_name text NOT NULL,
  weight integer NOT NULL CHECK (weight BETWEEN 3 AND 20),
  total integer NOT NULL CHECK (total >= 0),
  payment_method text NOT NULL,
  payment_status text NOT NULL DEFAULT 'Pending'
    CHECK (payment_status IN ('At pickup', 'Pending', 'Paid')),
  status text NOT NULL DEFAULT 'Scheduled'
    CHECK (status IN ('Scheduled', 'Collection', 'Washing', 'Drying', 'Ready', 'Delivered')),
  location text NOT NULL,
  slot text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders (created_at DESC);
CREATE INDEX IF NOT EXISTS orders_customer_id_idx ON orders (customer_id);
