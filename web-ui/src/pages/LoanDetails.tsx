import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLoan, returnLoan } from '../api';

export default function LoanDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [loan, setLoan] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    getLoan(id).then(setLoan).catch(err => {
      console.error(err);
      alert('Emprunt non trouvé');
      nav('/loans');
    });
  }, [id]);

  if (!loan) return <div>Chargement...</div>;

  return (
    <div>
      <h2>Détails emprunt</h2>
      <div><strong>ID:</strong> {loan.id}</div>
      <div><strong>Book:</strong> {loan.bookId}</div>
      <div><strong>Status:</strong> {loan.status}</div>
      <div><strong>Borrowed:</strong> {new Date(loan.borrowedAt).toLocaleString()}</div>
      <div><strong>Due:</strong> {new Date(loan.dueAt).toLocaleString()}</div>
      {loan.returnedAt && <div><strong>Returned:</strong> {new Date(loan.returnedAt).toLocaleString()}</div>}
      {loan.status === 'BORROWED' && <button onClick={async () => {
        try {
          await returnLoan(loan.id);
          alert('Retour effectué');
          nav('/loans');
        } catch (e) { console.error(e); alert('Erreur lors du retour'); }
      }}>Marquer comme retourné</button>}
    </div>
  );
}
