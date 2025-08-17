import fetch from 'node-fetch';

const BASE = process.env.CATALOG_BASE_URL || 'http://localhost:8081';
const INTERNAL_KEY = process.env.INTERNAL_KEY || '';

export async function checkAvailability(bookId: string): Promise<number> {
  const res = await fetch(`${BASE}/books/${bookId}/availability`);
  if (res.status === 404) return -1;
  const data = await res.json();
  return data.availableCopies ?? 0;
}

export async function decrement(bookId: string): Promise<number> {
  const res = await fetch(`${BASE}/books/${bookId}/_decrement`, { method: 'POST', headers: { 'x-internal-key': INTERNAL_KEY } });
  if (!res.ok) throw new Error('decrement failed');
  const data = await res.json();
  return data.availableCopies;
}

export async function increment(bookId: string): Promise<number> {
  const res = await fetch(`${BASE}/books/${bookId}/_increment`, { method: 'POST', headers: { 'x-internal-key': INTERNAL_KEY } });
  if (!res.ok) throw new Error('increment failed');
  const data = await res.json();
  return data.availableCopies;
}
