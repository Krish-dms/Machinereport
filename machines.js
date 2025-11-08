const express = require('express');
const router = express.Router();
const Machine = require('../models/Machine');

// List machines
router.get('/', async (req, res, next) => {
  try {
    const machines = await Machine.find().sort({ addedAt: -1 });
    res.json(machines);
  } catch (err) { next(err); }
});

// Add machine
router.post('/', async (req, res, next) => {
  try {
    const { name, code, location, meta } = req.body;
    if (!name || !code) return res.status(400).json({ message: 'name and code required' });
    const exists = await Machine.findOne({ code });
    if (exists) return res.status(400).json({ message: 'machine code exists' });
    const m = await Machine.create({ name, code, location, meta });
    res.status(201).json(m);
  } catch (err) { next(err); }
});

// Update machine (including status change)
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Machine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'not found' });
    res.json(updated);
  } catch (err) { next(err); }
});

// Delete
router.delete('/:id', async (req, res, next) => {
  try {
    const removed = await Machine.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'not found' });
    res.json({ message: 'deleted' });
  } catch (err) { next(err); }
});

module.exports = router;