const mongoose = require('mongoose');

const RepairSchema = new mongoose.Schema({
  machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine', required: true },
  reason: { type: String },
  takenBy: { type: String },
  takenAt: { type: Date, default: Date.now },
  returnedAt: { type: Date },
  returnedBy: { type: String },
  notes: { type: String },
  status: { type: String, enum: ['out','returned','in_progress'], default: 'out' }
});

module.exports = mongoose.model('Repair', RepairSchema);