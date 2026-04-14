CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS menu_items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  category VARCHAR(80),
  image_url TEXT,
  available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inventory (
  id SERIAL PRIMARY KEY,
  item_name VARCHAR(150) NOT NULL,
  quantity NUMERIC(10,2) DEFAULT 0,
  unit VARCHAR(30) DEFAULT 'pcs',
  threshold NUMERIC(10,2) DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  token_number VARCHAR(20) UNIQUE DEFAULT ('TKN-' || FLOOR(RANDOM() * 9000 + 1000)::TEXT),
  customer_name VARCHAR(120),
  customer_phone VARCHAR(30),
  total_price NUMERIC(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id) ON DELETE CASCADE,
  item_id INT,
  item_name VARCHAR(150) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  quantity INT NOT NULL
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id) ON DELETE CASCADE,
  method VARCHAR(40) NOT NULL,
  status VARCHAR(40) DEFAULT 'Pending',
  transaction_id VARCHAR(120),
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO admin_users (username, password)
VALUES ('admin', 'admin123')
ON CONFLICT (username) DO NOTHING;

INSERT INTO menu_items (name, price, category, image_url, available)
SELECT * FROM (VALUES
  ('Chicken Burger', 120, 'Fast Food', '', TRUE),
  ('Fried Rice', 140, 'Rice', '', TRUE),
  ('Cold Coffee', 80, 'Drinks', '', TRUE),
  ('Egg Fried Rice', 110, 'Rice', '', TRUE),
  ('Beef Burger', 160, 'Fast Food', '', TRUE)
) AS v(name, price, category, image_url, available)
WHERE NOT EXISTS (SELECT 1 FROM menu_items);

INSERT INTO inventory (item_name, quantity, unit, threshold)
SELECT * FROM (VALUES
  ('Chicken', 8, 'kg', 3),
  ('Rice', 25, 'kg', 5),
  ('Coffee', 15, 'jar', 4)
) AS v(item_name, quantity, unit, threshold)
WHERE NOT EXISTS (SELECT 1 FROM inventory);
