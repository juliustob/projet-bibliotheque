# Web UI - Bibliothèque en ligne

## Lancer en local

1. Installer dépendances:
```bash
cd web-ui
npm install
```

2. Démarrer:
```bash
npm run dev
```

3. Par défaut l'app attend que les services API soient disponibles :
- Catalog: http://localhost:8081
- Loans:   http://localhost:8082

Tu peux modifier les URLs via les variables Vite en créant un `.env` à la racine du projet web-ui, par exemple:
```
VITE_CATALOG_BASE=http://localhost:8081
VITE_LOANS_BASE=http://localhost:8082
```

## Pages
- `/` : liste des livres
- `/books/:id` : détails livre + bouton emprunter
- `/borrow` : formulaire d'emprunt (colle bookId ou utilise la navigation depuis la page livre)
- `/loans` : liste des emprunts pour l'userId stocké en localStorage
- `/loans/:id` : détails emprunt + bouton retour
