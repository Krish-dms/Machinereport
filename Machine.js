const mongoose = require('mongoose');

const MachineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  location: { type: String },
  status: { type: String, enum: ['working','faulty','under_repair','decommissioned'], default: 'working' },
  addedAt: { type: Date, default: Date.now },
  meta: { type: Object }
});

module.exports = mongoose.model('Machine', MachineSchema);