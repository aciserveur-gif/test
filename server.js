const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sequelize = require('./config/database');
require('dotenv').config();

const productRoutes = require('./routes/products');
const customerRoutes = require('./routes/customers');
const warehouseRoutes = require('./routes/warehouses');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connexion à la base de données
sequelize.authenticate()
  .then(() => {
    console.log('Connexion à la base de données réussie');
    // Synchronisation des modèles avec la base de données
    return sequelize.sync();
  })
  .catch(err => {
    console.error('Erreur de connexion à la base de données:', err);
  });

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Serveur de gestion de stock textile - API fonctionnelle' });
});

app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/warehouses', warehouseRoutes);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Accédez à http://localhost:${PORT} pour utiliser l'application`);
});