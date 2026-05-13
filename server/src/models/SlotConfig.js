const mongoose = require('mongoose');

const slotConfigSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true }, // YYYY-MM-DD
  slots: [{ type: String }], // ["09:00 AM", "09:30 AM", ...]
  blockedSlots: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('SlotConfig', slotConfigSchema);
