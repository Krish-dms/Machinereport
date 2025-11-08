const express = require('express');
const router = express.Router();
const Repair = require('../models/Repair');

// Create repair / outward entry
router.post('/', async (req, res, next) => {
  try {
    const doc = await Repair.create(req.body);
    res.status(201).json(doc);
  } catch (err) { next(err); }
});

// Update repair (mark returned etc.)
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await Repair.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'not found' });
    res.json(updated);
  } catch (err) { next(err); }
});

// List
router.get('/', async (req, res, next) => {
  try {
    const list = await Repair.find().populate('machine').sort({ takenAt: -1 });
    res.json(list);
  } catch (err) { next(err); }
});

module.exports = router;