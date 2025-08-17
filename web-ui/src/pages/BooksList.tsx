import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listBooks } from '../api';

export default function BooksList() {
  const [books, setBooks] = useState<any[]>([]);
  const [q, setQ] = useState('');

  async function load() {
    try {
      const data = await listBooks(q);
      setBooks(data || []);
    } catch (e) {
      console.error(e);
      alert('Erreur lors du chargement des livres');
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Liste des livres</h2>
      <div style={{ marginBottom: 12 }}>
        <input placeholder="Recherche par titre ou auteur" value={q} onChange={e => setQ(e.target.value)} />
        <button onClick={load}>Rechercher</button>
      </div>

      <ul className="list">
        {books.map(b => (
          <li key={b.id}>
            <Link to={`/books/${b.id}`}>{b.title}</Link>
            <div className="meta">{b.author} — {b.category} — dispo: {b.availableCopies}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
