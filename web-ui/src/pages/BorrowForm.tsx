import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { createLoan } from '../api';

function ensureUserId() {
  let uid = localStorage.getItem('userId');
  if (!uid) {
    uid = cryptoRandom();
    localStorage.setItem('userId', uid);
  }
  return uid;
}

function cryptoRandom() {
  return 'user-' + Math.random().toString(36).slice(2, 10);
}

export default function BorrowForm() {
  const nav = useNavigate();
  const loc: any = useLocation();
  const prefilledBookId = loc.state?.bookId;
  const [bookId, setBookId] = useState(prefilledBookId || '');
  const [days, setDays] = useState(14);

  async function submit(e: any) {
    e.preventDefault();
    const userId = ensureUserId();
    try {
      const loan = await createLoan(bookId, userId, Number(days));
      alert('Emprunt créé: ' + loan.id);
      nav(`/loans`);
    } catch (err: any) {
      console.error(err);
      if (err?.status === 409) alert('Plus de copies disponibles ou conflit');
      else alert('Erreur lors de la création de l'emprunt');
    }
  }

  return (
    <div>
      <h2>Formulaire d'emprunt</h2>
      <form onSubmit={submit}>
        <div>
          <label>Book ID</label><br />
          <input value={bookId} onChange={e => setBookId(e.target.value)} placeholder="Colle l'ID du livre ou sélectionne depuis la page livre" />
        </div>
        <div>
          <label>Durée (jours)</label><br />
          <input type="number" value={days} onChange={e => setDays(Number(e.target.value))} />
        </div>
        <button type="submit">Emprunter</button>
      </form>
    </div>
  );
}
