# Architecture du projet Bibliothèque en ligne

## Vue d’ensemble
L’application est construite sur une architecture **3-tiers** et découpée en **microservices**.

- **Tier Présentation** : Interface Web (React + Vite + TypeScript).
- **Tier Métier** : 2 microservices Express/TypeScript :
  - **Catalog Service** : gestion des livres.
  - **Loans Service** : gestion des emprunts et retours.
- **Tier Données** : deux bases PostgreSQL indépendantes.

## Schéma d’architecture

```mermaid
flowchart TD
    subgraph Client["Client (Front-end Web UI - React)"]
        UI["Navigateur Web (React)"]
    end

    subgraph Backend["Backend (APIs REST - Microservices)"]
        Catalog["Catalog Service\n(Node.js + Express + PostgreSQL)"]
        Loans["Loans Service\n(Node.js + Express + PostgreSQL)"]
    end

    subgraph Databases["Bases de données (Stockage)"]
        DB1[(Catalog DB\nPostgres :5433)]
        DB2[(Loans DB\nPostgres :5434)]
    end

    UI -->|HTTP REST| Catalog
    UI -->|HTTP REST| Loans
    Catalog -->|SQL| DB1
    Loans -->|SQL| DB2
    Loans -->|API interne /books/:id/_decrement\n/books/:id/_increment| Catalog
```

## Rôle de chaque composant
- **React Web UI** : interface utilisateur (liste livres, emprunts, formulaires).
- **Catalog Service** : CRUD livres, gestion disponibilité.
- **Loans Service** : gestion des emprunts/retours, synchronisation dispo avec Catalog.
- **Bases de données** : stockage persistant séparé (isolation par service).
