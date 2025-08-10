import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

pool.on('connect', () => console.log('DB connected'));
pool.on('error', (err) => { console.error('DB error', err); process.exit(1); });

export const query = async (text, params) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const ms = Date.now() - start;
  if (process.env.NODE_ENV !== 'test') console.log('SQL', { text, ms, rows: res.rowCount });
  return res;
};

export const getClient = () => pool.connect();

export default pool;
