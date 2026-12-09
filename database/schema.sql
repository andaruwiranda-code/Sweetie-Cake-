-- Sweetie Cakes database | PostgreSQL
-- Jalankan sekali melalui DBeaver SQL Editor atau Neon SQL Editor.
CREATE TABLE IF NOT EXISTS products (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  price NUMERIC(12,2) NOT NULL CHECK (price > 0),
  description TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '/images/strawberry-shortcake.jpg',
  category VARCHAR(80) NOT NULL DEFAULT 'Cake',
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  order_code VARCHAR(30) NOT NULL UNIQUE,
  customer_name VARCHAR(150) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  address TEXT NOT NULL,
  total NUMERIC(12,2) NOT NULL DEFAULT 0,
  status VARCHAR(40) NOT NULL DEFAULT 'Menunggu Konfirmasi',
  payment_method VARCHAR(40) NOT NULL DEFAULT 'Transfer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT REFERENCES products(id) ON DELETE SET NULL,
  product_name VARCHAR(150) NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price NUMERIC(12,2) NOT NULL,
  subtotal NUMERIC(12,2) NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active, category);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

INSERT INTO products (name, price, description, image_url, category, stock, is_featured)
SELECT 'Strawberry Shortcake', 38000, 'Sponge cake lembut dengan vanilla cream dan stroberi segar.', '/images/strawberry-shortcake.jpg', 'Fruit Cake', 12, TRUE
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Strawberry Shortcake');
INSERT INTO products (name, price, description, image_url, category, stock, is_featured)
SELECT 'Pink Heart Cake', 85000, 'Mini cake berbentuk hati dengan buttercream pink yang manis.', '/images/pink-heart-cake.jpg', 'Celebration Cake', 8, TRUE
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Pink Heart Cake');
INSERT INTO products (name, price, description, image_url, category, stock, is_featured)
SELECT 'Matcha Cream Cake', 42000, 'Perpaduan sponge matcha dan cream yang lembut.', '/images/matcha-cream-cake.jpg', 'Slice Cake', 10, FALSE
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Matcha Cream Cake');
INSERT INTO products (name, price, description, image_url, category, stock, is_featured)
SELECT 'Choco Ganache Cake', 45000, 'Chocolate cake dengan ganache glossy dan topping cokelat.', '/images/choco-ganache-cake.jpg', 'Chocolate Cake', 9, TRUE
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name='Choco Ganache Cake');
