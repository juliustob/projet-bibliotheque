import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBook } from '../api';

export default function BookDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [book, setBook] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    getBook(id).then(setBook).catch(err => {
      console.error(err);
      alert('Livre non trouvé');
      nav('/');
    });
  }, [id]);

  if (!book) return <div>Chargement...</div>;

  return (
    <div>
      <h2>{book.title}</h2>
      <div className="meta">{book.author} — {book.category}</div>
      <p>{book.description}</p>
      <p>Total: {book.totalCopies} — Disponible: {book.availableCopies}</p>
      <button onClick={() => nav('/borrow', { state: { bookId: book.id } })} disabled={book.availableCopies <= 0}>
        Emprunter ce livre
      </button>
    </div>
  );
}
