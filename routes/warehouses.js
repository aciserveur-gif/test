const express = require('express');
const router = express.Router();
const Warehouse = require('../models/Warehouse');

// GET - Récupérer tous les entrepôts
router.get('/', async (req, res) => {
  try {
    const warehouses = await Warehouse.findAll();
    res.json(warehouses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Récupérer un entrepôt par ID
router.get('/:id', async (req, res) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) {
      return res.status(404).json({ error: 'Entrepôt non trouvé' });
    }
    res.json(warehouse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Créer un nouvel entrepôt
router.post('/', async (req, res) => {
  try {
    const warehouse = await Warehouse.create(req.body);
    res.status(201).json(warehouse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT - Mettre à jour un entrepôt
router.put('/:id', async (req, res) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) {
      return res.status(404).json({ error: 'Entrepôt non trouvé' });
    }
    await warehouse.update(req.body);
    res.json(warehouse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Supprimer un entrepôt
router.delete('/:id', async (req, res) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) {
      return res.status(404).json({ error: 'Entrepôt non trouvé' });
    }
    await warehouse.destroy();
    res.json({ message: 'Entrepôt supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;