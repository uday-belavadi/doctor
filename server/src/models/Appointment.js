const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true, trim: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  age: { type: Number, required: true, min: 1, max: 120 },
  gender: { type: String, required: true, enum: ['male', 'female', 'other'] },
  date: { type: String, required: true }, // stored as YYYY-MM-DD
  timeSlot: { type: String, required: true },
  reason: { type: String, required: true, trim: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  notes: { type: String, default: '' },
}, { timestamps: true });

// Prevent double booking of same slot on same date
appointmentSchema.index({ date: 1, timeSlot: 1 }, { unique: false });

module.exports = mongoose.model('Appointment', appointmentSchema);
