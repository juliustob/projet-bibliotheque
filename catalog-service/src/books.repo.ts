import { pool } from './db.js';
import { randomUUID } from 'crypto';

export async function searchBooks(params: { q?: string; author?: string; category?: string; page?: number; limit?: number; }) {
  const { q, author, category } = params;
  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(100, Math.max(1, params.limit ?? 20));
  const offset = (page - 1) * limit;

  const values: any[] = [];
  const where: string[] = [];

  if (q && q.trim() !== '') {
    values.push(`%${q}%`);
    where.push("(title ILIKE $" + values.length + " OR author ILIKE $" + values.length + ")");
  }
  if (author && author.trim() !== '') {
    values.push(`%${author}%`);
    where.push("author ILIKE $" + values.length);
  }
  if (category && category.trim() !== '') {
    values.push(category);
    where.push("category = $" + values.length);
  }

  const whereClause = where.length ? ('WHERE ' + where.join(' AND ')) : '';
  const sql = `SELECT id, isbn, title, author, category, description, cover_url as "coverUrl", total_copies as "totalCopies", available_copies as "availableCopies", created_at as "createdAt", updated_at as "updatedAt"
               FROM books ${whereClause}
               ORDER BY created_at DESC
               LIMIT ${limit} OFFSET ${offset}`;
  const { rows } = await pool.query(sql, values);
  return rows;
}

export async function getBook(id: string) {
  const { rows } = await pool.query(`SELECT id, isbn, title, author, category, description, cover_url as "coverUrl", total_copies as "totalCopies", available_copies as "availableCopies", created_at as "createdAt", updated_at as "updatedAt"
    FROM books WHERE id=$1`, [id]);
  return rows[0] || null;
}

export async function createBook(input: any) {
  const id = randomUUID();
  const now = new Date();
  const {
    isbn, title, author, category = null, description = null, coverUrl = null, totalCopies
  } = input;
  const available = Number(totalCopies);
  const sql = `INSERT INTO books(id, isbn, title, author, category, description, cover_url, total_copies, available_copies, created_at, updated_at)
               VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
               RETURNING id, isbn, title, author, category, description, cover_url as "coverUrl", total_copies as "totalCopies", available_copies as "availableCopies", created_at as "createdAt", updated_at as "updatedAt"`;
  const { rows } = await pool.query(sql, [id, isbn, title, author, category, description, coverUrl, totalCopies, available, now, now]);
  return rows[0];
}

export async function updateBook(id: string, input: any) {
  const existing = await getBook(id);
  if (!existing) return null;

  const total = input.totalCopies ?? existing.totalCopies;
  const delta = total - existing.totalCopies;
  let available = existing.availableCopies + delta;
  if (available < 0) available = 0;

  const now = new Date();
  const sql = `UPDATE books SET
    isbn = COALESCE($2, isbn),
    title = COALESCE($3, title),
    author = COALESCE($4, author),
    category = COALESCE($5, category),
    description = COALESCE($6, description),
    cover_url = COALESCE($7, cover_url),
    total_copies = COALESCE($8, total_copies),
    available_copies = $9,
    updated_at = $10
    WHERE id = $1
    RETURNING id, isbn, title, author, category, description, cover_url as "coverUrl", total_copies as "totalCopies", available_copies as "availableCopies", created_at as "CreatedAt", updated_at as "UpdatedAt"`;

  const { rows } = await pool.query(sql, [
    id,
    input.isbn, input.title, input.author, input.category ?? null, input.description ?? null, input.coverUrl ?? null,
    total,
    available,
    now
  ]);
  const row = rows[0];
  if (row) {
    row["createdAt"] = row["CreatedAt"];
    row["updatedAt"] = row["UpdatedAt"];
    delete row["CreatedAt"]; delete row["UpdatedAt"];
  }
  return row || null;
}

export async function deleteBook(id: string) {
  await pool.query('DELETE FROM books WHERE id=$1', [id]);
}

export async function changeAvailability(id: string, delta: number) {
  const sql = `UPDATE books SET available_copies = GREATEST(available_copies + $2, 0), updated_at = NOW() WHERE id=$1 RETURNING available_copies as "available"`;
  const { rows } = await pool.query(sql, [id, delta]);
  return rows[0]?.available ?? null;
}

export async function getAvailability(id: string) {
  const { rows } = await pool.query('SELECT available_copies as "available" FROM books WHERE id=$1', [id]);
  return rows[0]?.available ?? null;
}
