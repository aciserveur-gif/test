#!/bin/bash
echo "Installation des dépendances nécessaires..."

# Suppression des anciens fichiers
rm -rf node_modules package-lock.json

# Installation avec des options pour éviter les erreurs
npm install express cors body-parser dotenv --no-audit --no-fund

if [ $? -eq 0 ]; then
    echo "Installation des dépendances de base réussie"
    
    # Installation des dépendances pour la base de données
    npm install sequelize sqlite3 --no-audit --no-fund
    
    if [ $? -eq 0 ]; then
        echo "Installation complète réussie"
    else
        echo "Erreur lors de l'installation de sequelize et sqlite3"
    fi
else
    echo "Erreur lors de l'installation des dépendances de base"
fi