const express = require('express');
const cors = require('cors');
const fs = require('fs/promises');
const path = require('path');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const asyncHandler = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, message: error.message || 'Server error' });
  }
};

app.get('/', (_, res) => res.send('SMART-CANTEEN Backend OK ✅'));
app.get('/api/health', asyncHandler(async (_, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json({ ok: true, time: result.rows[0].now });
}));

app.post('/api/admin/login', asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  const result = await pool.query(
    'SELECT id, username FROM admin_users WHERE username=$1 AND password=$2',
    [username, password]
  );
  if (result.rows.length === 0) return res.status(401).json({ ok: false, message: 'Invalid credentials' });
  res.json({ ok: true, admin: result.rows[0] });
}));

app.put('/api/admin/:id/password', asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { password } = req.body;
  const result = await pool.query('UPDATE admin_users SET password=$1 WHERE id=$2 RETURNING id, username', [password, id]);
  if (!result.rows[0]) return res.status(404).json({ ok: false, message: 'Admin not found' });
  res.json({ ok: true, admin: result.rows[0] });
}));

app.get('/api/menu', asyncHandler(async (_, res) => {
  const result = await pool.query('SELECT * FROM menu_items ORDER BY id ASC');
  res.json(result.rows);
}));
app.post('/api/menu', asyncHandler(async (req, res) => {
  const { name, price, category, image_url, available } = req.body;
  const result = await pool.query(
    'INSERT INTO menu_items (name, price, category, image_url, available) VALUES ($1,$2,$3,$4,$5) RETURNING *',
    [name, price, category || null, image_url || null, available ?? true]
  );
  res.json(result.rows[0]);
}));
app.put('/api/menu/:id', asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { name, price, category, image_url, available } = req.body;
  const result = await pool.query(
    `UPDATE menu_items SET name=$1, price=$2, category=$3, image_url=$4, available=$5 WHERE id=$6 RETURNING *`,
    [name, price, category || null, image_url || null, available ?? true, id]
  );
  if (!result.rows[0]) return res.status(404).json({ ok: false, message: 'Menu item not found' });
  res.json(result.rows[0]);
}));
app.delete('/api/menu/:id', asyncHandler(async (req, res) => {
  await pool.query('DELETE FROM menu_items WHERE id=$1', [Number(req.params.id)]);
  res.json({ ok: true });
}));

app.get('/api/inventory', asyncHandler(async (_, res) => {
  const result = await pool.query('SELECT * FROM inventory ORDER BY id ASC');
  res.json(result.rows);
}));
app.post('/api/inventory', asyncHandler(async (req, res) => {
  const { item_name, quantity, unit, threshold } = req.body;
  const result = await pool.query(
    'INSERT INTO inventory (item_name, quantity, unit, threshold) VALUES ($1,$2,$3,$4) RETURNING *',
    [item_name, quantity ?? 0, unit || 'pcs', threshold ?? 0]
  );
  res.json(result.rows[0]);
}));
app.put('/api/inventory/:id', asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const { item_name, quantity, unit, threshold } = req.body;
  const result = await pool.query(
    'UPDATE inventory SET item_name=$1, quantity=$2, unit=$3, threshold=$4, updated_at=NOW() WHERE id=$5 RETURNING *',
    [item_name, quantity, unit, threshold, id]
  );
  if (!result.rows[0]) return res.status(404).json({ ok: false, message: 'Inventory item not found' });
  res.json(result.rows[0]);
}));
app.delete('/api/inventory/:id', asyncHandler(async (req, res) => {
  await pool.query('DELETE FROM inventory WHERE id=$1', [Number(req.params.id)]);
  res.json({ ok: true });
}));

app.post('/api/orders', asyncHandler(async (req, res) => {
  const { customer_name, customer_phone, items, total_price, payment } = req.body;
  const orderRes = await pool.query(
    `INSERT INTO orders (customer_name, customer_phone, total_price, status) VALUES ($1,$2,$3,'Pending') RETURNING id, token_number, created_at`,
    [customer_name || null, customer_phone || null, total_price]
  );
  const orderId = orderRes.rows[0].id;
  for (const it of items || []) {
    await pool.query(
      'INSERT INTO order_items (order_id, item_id, item_name, price, quantity) VALUES ($1,$2,$3,$4,$5)',
      [orderId, it.id, it.name, it.price, it.qty]
    );
  }
  if (payment?.method) {
    await pool.query(
      'INSERT INTO payments (order_id, method, status, transaction_id) VALUES ($1,$2,$3,$4)',
      [orderId, payment.method, payment.method === 'Cash' ? 'Approved' : 'Pending', payment.transaction_id || null]
    );
  }
  res.json({ ok: true, orderId, token: orderRes.rows[0].token_number });
}));
app.get('/api/orders', asyncHandler(async (_, res) => {
  const result = await pool.query('SELECT * FROM orders ORDER BY id DESC');
  res.json(result.rows);
}));
app.get('/api/orders/:id/details', asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const order = await pool.query('SELECT * FROM orders WHERE id=$1', [id]);
  const items = await pool.query('SELECT * FROM order_items WHERE order_id=$1 ORDER BY id ASC', [id]);
  const payment = await pool.query('SELECT * FROM payments WHERE order_id=$1 ORDER BY id DESC LIMIT 1', [id]);
  res.json({ order: order.rows[0] || null, items: items.rows, payment: payment.rows[0] || null });
}));
app.put('/api/orders/:id/status', asyncHandler(async (req, res) => {
  const result = await pool.query('UPDATE orders SET status=$1 WHERE id=$2 RETURNING *', [req.body.status, Number(req.params.id)]);
  if (!result.rows[0]) return res.status(404).json({ ok: false, message: 'Order not found' });
  res.json(result.rows[0]);
}));

app.get('/api/payments', asyncHandler(async (_, res) => {
  const result = await pool.query('SELECT p.*, o.total_price, o.status AS order_status FROM payments p JOIN orders o ON o.id = p.order_id ORDER BY p.id DESC');
  res.json(result.rows);
}));
app.put('/api/payments/:id/status', asyncHandler(async (req, res) => {
  const result = await pool.query('UPDATE payments SET status=$1 WHERE id=$2 RETURNING *', [req.body.status, Number(req.params.id)]);
  if (!result.rows[0]) return res.status(404).json({ ok: false, message: 'Payment not found' });
  res.json(result.rows[0]);
}));

app.get('/api/reports/summary', asyncHandler(async (_, res) => {
  const today = await pool.query(`SELECT COUNT(*)::int AS orders, COALESCE(SUM(total_price),0)::numeric AS revenue FROM orders WHERE created_at::date = CURRENT_DATE`);
  const month = await pool.query(`SELECT COUNT(*)::int AS orders, COALESCE(SUM(total_price),0)::numeric AS revenue FROM orders WHERE date_trunc('month', created_at) = date_trunc('month', CURRENT_DATE)`);
  res.json({ today: today.rows[0], month: month.rows[0] });
}));
app.get('/api/reports/top-item', asyncHandler(async (_, res) => {
  const result = await pool.query(`SELECT item_name, SUM(quantity)::int AS total_quantity FROM order_items GROUP BY item_name ORDER BY total_quantity DESC LIMIT 1`);
  res.json(result.rows[0] || null);
}));
app.get('/api/db/quick', asyncHandler(async (_, res) => {
  const [orders, payments, menu, inventory] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS count FROM orders'),
    pool.query('SELECT COUNT(*)::int AS count FROM payments'),
    pool.query('SELECT COUNT(*)::int AS count FROM menu_items'),
    pool.query('SELECT COUNT(*)::int AS count FROM inventory'),
  ]);
  res.json({
    orders: orders.rows[0].count,
    payments: payments.rows[0].count,
    menu_items: menu.rows[0].count,
    inventory_items: inventory.rows[0].count,
  });
}));

const PORT = Number(process.env.PORT || 5000);

async function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf8');
  await pool.query(schemaSql);
  console.log('Database schema ready');
}

async function startServer() {
  await initDatabase();
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
