Projet Bibliothèque en ligne   Nom : Julius Auréole Sèmèvo TOBOE
Description

Ce projet met en place une application de gestion de bibliothèque en ligne reposant sur une architecture 3-tiers avec des microservices.

Frontend (React + Vite + TypeScript) : interface utilisateur.

Backend (Node.js + Express) : deux microservices (Catalog et Loans).

Bases de données (PostgreSQL) : une base pour les livres, une autre pour les emprunts.


 Architecture

L’architecture suit le modèle 3-tiers :

1-Tier Présentation : Web UI en React.

2-Tier Métier : microservices Catalog et Loans en Node.js/Express.

3-Tier Données : deux bases Postgres indépendantes

Structure du projet

projet-bibliotheque/
├── catalog-service/        # Microservice Catalog (livres)
├── loans-service/          # Microservice Loans (emprunts)
├── web-ui/                 # Frontend React
├── catalog_schema.sql      # Schéma SQL BDD Catalog
├── loans_schema.sql        # Schéma SQL BDD Loans
├── docker-compose.yml      # Déploiement des bases Postgres
├── architecture_overview.md# Documentation d’architecture
└── README.md               # Ce fichier

Installation et exécution
1. Lancer les bases de données
docker compose up -d
docker exec -i catalog-db psql -U catalog_user -d catalog_db < catalog_schema.sql
docker exec -i loans-db psql -U loans_user -d loans_db < loans_schema.sql

2. Lancer le Catalog Service
cd catalog-service
cp .env.example .env
npm install
npm run dev

3. Lancer le Loans Service
cd loans-service
cp .env.example .env
npm install
npm run dev

4. Lancer le Frontend
cd web-ui
npm install
npm run dev

