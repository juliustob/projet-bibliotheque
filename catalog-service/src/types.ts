export interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category?: string | null;
  description?: string | null;
  coverUrl?: string | null;
  totalCopies: number;
  availableCopies: number;
  createdAt: string;
  updatedAt: string;
}
