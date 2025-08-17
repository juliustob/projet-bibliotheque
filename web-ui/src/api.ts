
const CATALOG_BASE = (import.meta.env.VITE_CATALOG_BASE || 'http://localhost:8081').replace(/\/$/, '');
const LOANS_BASE = (import.meta.env.VITE_LOANS_BASE || 'http://localhost:8082').replace(/\/$/, '');

export async function fetchJson(url: string, opts?: any) {
  const res = await fetch(url, opts);
  const txt = await res.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!res.ok) throw { status: res.status, data };
  return data;
}

// Catalog
export function listBooks(q?: string) {
  const qs = q ? `?q=${encodeURIComponent(q)}` : '';
  return fetchJson(`${CATALOG_BASE}/books${qs}`);
}

export function getBook(id: string) {
  return fetchJson(`${CATALOG_BASE}/books/${id}`);
}

// Loans
export function createLoan(bookId: string, userId: string, days = 14) {
  return fetchJson(`${LOANS_BASE}/loans`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookId, userId, days })
  });
}

export function listLoans(userId: string) {
  return fetchJson(`${LOANS_BASE}/users/${userId}/loans`);
}

export function getLoan(id: string) {
  return fetchJson(`${LOANS_BASE}/loans/${id}`);
}

export function returnLoan(id: string) {
  return fetchJson(`${LOANS_BASE}/loans/${id}/return`, { method: 'PATCH' });
}
