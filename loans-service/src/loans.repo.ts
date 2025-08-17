import { pool } from './db.js';
import { randomUUID } from 'crypto';

export async function createLoan(input: { bookId: string; userId: string; days: number; }) {
  const id = randomUUID();
  const borrowedAt = new Date();
  const dueAt = new Date(Date.now() + (input.days ?? 14) * 24 * 3600 * 1000);
  const sql = `INSERT INTO loans(id, book_id, user_id, status, borrowed_at, due_at)
               VALUES ($1,$2,$3,'BORROWED',$4,$5)
               RETURNING id, book_id as "bookId", user_id as "userId", status, borrowed_at as "borrowedAt", due_at as "dueAt", returned_at as "returnedAt"`;
  const { rows } = await pool.query(sql, [id, input.bookId, input.userId, borrowedAt, dueAt]);
  return rows[0];
}

export async function returnLoan(id: string) {
  const retAt = new Date();
  const sql = `UPDATE loans SET status='RETURNED', returned_at=$2 WHERE id=$1 AND status='BORROWED'
               RETURNING id, book_id as "bookId", user_id as "userId", status, borrowed_at as "borrowedAt", due_at as "dueAt", returned_at as "returnedAt"`;
  const { rows } = await pool.query(sql, [id, retAt]);
  return rows[0] || null;
}

export async function getLoan(id: string) {
  const { rows } = await pool.query(`SELECT id, book_id as "bookId", user_id as "userId", status, borrowed_at as "borrowedAt", due_at as "dueAt", returned_at as "returnedAt"
                                     FROM loans WHERE id=$1`, [id]);
  return rows[0] || null;
}

export async function listLoans(filters: { userId?: string; status?: string; before?: string; after?: string; }) {
  const where: string[] = [];
  const values: any[] = [];

  if (filters.userId) {
    values.push(filters.userId);
    where.push(`user_id = $${values.length}`);
  }
  if (filters.status) {
    values.push(filters.status);
    where.push(`status = $${values.length}`);
  }
  if (filters.before) {
    values.push(new Date(filters.before));
    where.push(`borrowed_at <= $${values.length}`);
  }
  if (filters.after) {
    values.push(new Date(filters.after));
    where.push(`borrowed_at >= $${values.length}`);
  }
  const whereClause = where.length ? ('WHERE ' + where.join(' AND ')) : '';
  const sql = `SELECT id, book_id as "bookId", user_id as "userId", status, borrowed_at as "borrowedAt", due_at as "dueAt", returned_at as "returnedAt"
               FROM loans ${whereClause} ORDER BY borrowed_at DESC`;
  const { rows } = await pool.query(sql, values);
  return rows;
}
