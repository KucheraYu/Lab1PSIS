const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'lab3_db',
  port: 5432,
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

app.get('/api/items', async (req, res) => {
  try {
    const { category } = req.query;
    if (category && category !== 'Усі') {
      const result = await pool.query(
        'SELECT id, category, title, description FROM items WHERE category = $1 ORDER BY id',
        [category]
      );
      return res.json(result.rows);
    }
    const result = await pool.query(
      'SELECT id, category, title, description FROM items ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database connection or query error' });
  }
});

app.listen(port, () => {
  console.log(`API listening on port ${port}`);
});