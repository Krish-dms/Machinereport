const express = require('express');
const router = express.Router();
const Repair = require('../models/Repair');
const Machine = require('../models/Machine');

// Date-wise / daily (query: ?date=YYYY-MM-DD)
router.get('/daily', async (req, res, next) => {
  try {
    const { date } = req.query; if (!date) return res.status(400).json({ message: 'date required (YYYY-MM-DD)' });
    const d = new Date(date);
    const start = new Date(d.setHours(0,0,0,0));
    const end = new Date(d.setHours(23,59,59,999));
    const repairs = await Repair.find({ takenAt: { $gte: start, $lte: end } }).populate('machine');
    res.json({ repairs });
  } catch (err) { next(err); }
});

// Monthly (query: ?month=YYYY-MM)
router.get('/monthly', async (req, res, next) => {
  try {
    const { month } = req.query; if (!month) return res.status(400).json({ message: 'month required (YYYY-MM)' });
    const [y, m] = month.split('-').map(Number);
    const start = new Date(y, m-1, 1);
    const end = new Date(y, m, 0, 23,59,59,999);
    const repairs = await Repair.find({ takenAt: { $gte: start, $lte: end } }).populate('machine');
    res.json({ repairs });
  } catch (err) { next(err); }
});

module.exports = router;