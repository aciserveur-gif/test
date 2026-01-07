const { Sequelize } = require('sequelize');

// Utilisation d'une base SQLite pour une installation locale simplifiée
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // Fichier de base de données local
  logging: false // Désactiver les logs SQL pour plus de clarté
});

module.exports = sequelize;