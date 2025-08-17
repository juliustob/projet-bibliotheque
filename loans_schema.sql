-- Loans Service Schema
CREATE TABLE IF NOT EXISTS loans (
    id SERIAL PRIMARY KEY,
    userId VARCHAR(100) NOT NULL,
    bookId INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'BORROWED',
    borrowedAt TIMESTAMP DEFAULT NOW(),
    dueAt TIMESTAMP NOT NULL,
    returnedAt TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
