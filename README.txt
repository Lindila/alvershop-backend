═══════════════════════════════════════════════
       ALVERSHOP — BACKEND (Node.js + MongoDB)
═══════════════════════════════════════════════

ÉTAPES D'INSTALLATION
─────────────────────

1. OUVRIR UN TERMINAL dans ce dossier (alvershop-backend)

2. INSTALLER LES DÉPENDANCES :
   npm install

3. CRÉER LES ADMINS dans la base de données (UNE SEULE FOIS) :
   node seed-admins.js

4. DÉMARRER LE SERVEUR :
   npm run dev        ← en développement (avec rechargement auto)
   npm start          ← en production

5. Le serveur tourne sur : http://localhost:5000

─────────────────────────────────────────────
COMPTES ADMIN
─────────────────────────────────────────────
Les comptes admin sont créés par seed-admins.js à partir des variables
ADMIN1_* / ADMIN2_* du fichier .env (voir .env.example).
Aucun identifiant ne doit figurer dans ce dépôt.

─────────────────────────────────────────────
FICHIER .env (à créer à partir de .env.example, jamais commité)
─────────────────────────────────────────────
MONGO_URI  → lien MongoDB Atlas (à renseigner)
JWT_SECRET → clé secrète pour les tokens
PORT       → port du serveur (5000 par défaut)
CLIENT_URL → URL de ton frontend Netlify (à mettre à jour après déploiement)

─────────────────────────────────────────────
ROUTES API DISPONIBLES
─────────────────────────────────────────────
POST   /api/auth/register     → Créer un compte
POST   /api/auth/login        → Se connecter

GET    /api/products          → Liste des produits
POST   /api/products          → Ajouter un produit (admin)
PUT    /api/products/:id      → Modifier un produit (admin)
DELETE /api/products/:id      → Supprimer un produit (admin)

GET    /api/users             → Liste des clients (admin)
DELETE /api/users/:id         → Supprimer un client (admin)

─────────────────────────────────────────────
HÉBERGEMENT SUR RENDER (gratuit)
─────────────────────────────────────────────
1. Crée un compte sur render.com
2. "New Web Service" → connecte ton GitHub
3. Dépose ce dossier sur GitHub d'abord
4. Dans Render : Build Command = "npm install"
                 Start Command = "npm start"
5. Ajoute les variables d'environnement (copie depuis .env)
6. Copie l'URL Render et mets-la dans CLIENT_URL du .env

═══════════════════════════════════════════════
