import React, { useEffect, useState } from 'react';
import { listLoans } from '../api';
import { Link } from 'react-router-dom';

export default function LoansList() {
  const [loans, setLoans] = useState<any[]>([]);
  const [userId, setUserId] = useState(localStorage.getItem('userId') || '');

  useEffect(() => {
    if (userId) load();
  }, [userId]);

  async function load() {
    try {
      const data = await listLoans(userId);
      setLoans(data || []);
    } catch (e) {
      console.error(e);
      alert('Erreur lors du chargement des emprunts');
    }
  }

  return (
    <div>
      <h2>Mes emprunts</h2>
      {!userId && <div style={{ marginBottom: 8 }}>
        <button onClick={() => { const id = 'user-' + Math.random().toString(36).slice(2,8); localStorage.setItem('userId', id); setUserId(id); }}>Générer userId</button>
      </div>}
      {userId && <div style={{ marginBottom: 8 }}><small>userId: {userId}</small></div>}
      <ul className="list">
        {loans.map(l => (
          <li key={l.id}>
            <Link to={`/loans/${l.id}`}>{l.id}</Link>
            <div className="meta">Book: {l.bookId} — Status: {l.status} — Due: {new Date(l.dueAt).toLocaleDateString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
