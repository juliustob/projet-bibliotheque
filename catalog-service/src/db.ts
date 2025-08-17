import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgres://catalog_user:catalog_pass@localhost:5433/catalog_db';

export const pool = new Pool({ connectionString: DATABASE_URL });

export async function ping() {
  const r = await pool.query('select 1');
  return r.rows[0];
}
