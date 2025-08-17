import { Request, Response } from 'express';
import * as repo from './books.repo.js';

export async function list(req: Request, res: Response) {
  const { q, author, category, page, limit } = req.query as any;
  const data = await repo.searchBooks({ q, author, category, page: page ? Number(page) : undefined, limit: limit ? Number(limit) : undefined });
  res.json(data);
}

export async function get(req: Request, res: Response) {
  const book = await repo.getBook(req.params.id);
  if (!book) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  res.json(book);
}

export async function create(req: Request, res: Response) {
  try {
    const created = await repo.createBook(req.body);
    res.status(201).json(created);
  } catch (e: any) {
    if (e?.message?.includes('duplicate key')) {
      return res.status(409).json({ error: 'CONFLICT', message: 'ISBN already exists' });
    }
    throw e;
  }
}

export async function update(req: Request, res: Response) {
  const updated = await repo.updateBook(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  res.json(updated);
}

export async function remove(req: Request, res: Response) {
  await repo.deleteBook(req.params.id);
  res.status(204).send();
}

export async function availability(req: Request, res: Response) {
  const available = await repo.getAvailability(req.params.id);
  if (available === null) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  res.json({ availableCopies: available });
}

export async function decrement(req: Request, res: Response) {
  const key = req.header('x-internal-key');
  if (key !== process.env.INTERNAL_KEY) return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid internal key' });
  const available = await repo.changeAvailability(req.params.id, -1);
  if (available === null) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  res.json({ availableCopies: available });
}

export async function increment(req: Request, res: Response) {
  const key = req.header('x-internal-key');
  if (key !== process.env.INTERNAL_KEY) return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid internal key' });
  const available = await repo.changeAvailability(req.params.id, +1);
  if (available === null) return res.status(404).json({ error: 'RESOURCE_NOT_FOUND', message: 'Book not found' });
  res.json({ availableCopies: available });
}
