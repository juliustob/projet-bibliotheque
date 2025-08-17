import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import BooksList from './pages/BooksList';
import BookDetails from './pages/BookDetails';
import BorrowForm from './pages/BorrowForm';
import LoansList from './pages/LoansList';
import LoanDetails from './pages/LoanDetails';

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Bibliothèque en ligne</h1>
        <nav>
          <Link to="/">Livres</Link> | <Link to="/borrow">Emprunter</Link> | <Link to="/loans">Mes emprunts</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<BooksList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/borrow" element={<BorrowForm />} />
          <Route path="/loans" element={<LoansList />} />
          <Route path="/loans/:id" element={<LoanDetails />} />
        </Routes>
      </main>

      <footer>
        <small>Projet - Bibliothèque en ligne</small>
      </footer>
    </div>
  );
}
