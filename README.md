# Application de Gestion de Stock Textile

## Description
Cette application web permet de gérer un inventaire de textiles et de marchandises. Elle offre des fonctionnalités pour gérer les produits, les clients et les entrepôts.

## Fonctionnalités
- Gestion des produits (ajout, modification, suppression, consultation)
- Gestion des clients (ajout, modification, suppression, consultation)
- Gestion des entrepôts (ajout, modification, suppression, consultation)
- Suivi des quantités en stock

## Technologies utilisées
- Node.js
- Express.js
- SQLite (base de données légère pour une installation locale simplifiée)
- Sequelize (ORM pour la gestion de la base de données)

## Installation

1. Assurez-vous d'avoir Node.js installé sur votre système
2. Clonez ce dépôt
3. Exécutez la commande suivante pour installer les dépendances :
   ```bash
   npm install
   ```
4. Lancez l'application avec la commande :
   ```bash
   npm start
   ```

## Utilisation
L'application sera accessible à l'adresse : http://localhost:3000

### Endpoints API
- Produits : 
  - GET /api/products - Liste tous les produits
  - GET /api/products/:id - Récupère un produit spécifique
  - POST /api/products - Crée un nouveau produit
  - PUT /api/products/:id - Met à jour un produit
  - DELETE /api/products/:id - Supprime un produit

- Clients :
  - GET /api/customers - Liste tous les clients
  - GET /api/customers/:id - Récupère un client spécifique
  - POST /api/customers - Crée un nouveau client
  - PUT /api/customers/:id - Met à jour un client
  - DELETE /api/customers/:id - Supprime un client

- Entrepôts :
  - GET /api/warehouses - Liste tous les entrepôts
  - GET /api/warehouses/:id - Récupère un entrepôt spécifique
  - POST /api/warehouses - Crée un nouvel entrepôt
  - PUT /api/warehouses/:id - Met à jour un entrepôt
  - DELETE /api/warehouses/:id - Supprime un entrepôt

## Configuration
Vous pouvez modifier les paramètres dans le fichier `.env` :
- PORT : Port sur lequel l'application s'exécutera (par défaut 3000)
- DB_NAME : Nom de la base de données
- DB_USER : Nom d'utilisateur pour la base de données
- DB_PASS : Mot de passe pour la base de données
- JWT_SECRET : Clé secrète pour les tokens JWT

## Sécurité
L'application utilise SQLite pour une installation locale simplifiée et sécurisée sans configuration de serveur de base de données externe.