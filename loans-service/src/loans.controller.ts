import { Request, Response } from 'express';
import * as repo from './loans.repo.js';
import * as catalog from './catalog.client.js';

export async function create(req: Request, res: Response) {
  const { bookId, userId, days } = req.body || {};
  if (!bookId || !userId) return res.status(400).json({ error: 'BAD_REQUEST', message: 'bookId and userId are required' });

  const available = await catalog.checkAvailability(bookId);
  if (available < 0) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  if (available === 0) return res.status(409).json({ error: 'NO_STOCK', message: 'No copies available' });

  await catalog.decrement(bookId);
  const loan = await repo.createLoan({ bookId, userId, days: Number(days ?? 14) });
  res.status(201).json(loan);
}

export async function markReturn(req: Request, res: Response) {
  const { id } = req.params;
  const existing = await repo.getLoan(id);
  if (!existing) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Loan not found' });
  if (existing.status === 'RETURNED') return res.status(409).json({ error: 'ALREADY_RETURNED', message: 'Loan already returned' });

  const loan = await repo.returnLoan(id);
  await catalog.increment(existing.bookId);
  res.json(loan);
}

export async function get(req: Request, res: Response) {
  const loan = await repo.getLoan(req.params.id);
  if (!loan) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Loan not found' });
  res.json(loan);
}

export async function list(req: Request, res: Response) {
  const { userId, status, before, after } = req.query as any;
  const loans = await repo.listLoans({ userId, status, before, after });
  res.json(loans);
}

export async function listByUser(req: Request, res: Response) {
  const loans = await repo.listLoans({ userId: req.params.userId });
  res.json(loans);
}
