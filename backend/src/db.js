const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

const isProduction = process.env.NODE_ENV === 'production';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
});

async function initDatabase() {
  const client = await pool.connect();
  try {
    const schemaSql = fs.readFileSync(path.join(__dirname, '../sql/schema.sql'), 'utf8');
    await client.query(schemaSql);

    const { rows } = await client.query('SELECT COUNT(*)::int AS cnt FROM monthly_overheads');
    if (rows[0].cnt === 0) {
      const seedSql = fs.readFileSync(path.join(__dirname, '../sql/seed.sql'), 'utf8');
      await client.query(seedSql);
      console.log('Database initialized and seeded from Southern Fiber Excel data.');
    }
  } finally {
    client.release();
  }
}

module.exports = { pool, initDatabase };
