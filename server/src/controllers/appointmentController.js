const Appointment = require('../models/Appointment');
const SlotConfig = require('../models/SlotConfig');
const mongoose = require('mongoose');

// Default time slots for a day
const DEFAULT_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
  '06:00 PM', '06:30 PM', '07:00 PM',
];

// GET /api/appointments/slots/:date
const getSlots = async (req, res) => {
  try {
    const { date } = req.params;

    if (mongoose.connection.readyState !== 1) {
      return res.json({
        success: true,
        databaseAvailable: false,
        slots: DEFAULT_SLOTS.map(slot => ({
          time: slot,
          isBooked: false,
          isBlocked: false,
          isAvailable: true,
        })),
      });
    }

    // Get custom config for this date (if admin set it)
    const config = await SlotConfig.findOne({ date });
    const availableSlots = config ? config.slots : DEFAULT_SLOTS;
    const blockedSlots = config ? config.blockedSlots : [];

    // Get already booked slots for this date (approved or pending)
    const booked = await Appointment.find({
      date,
      status: { $in: ['pending', 'approved'] }
    }).select('timeSlot');

    const bookedSlots = booked.map(a => a.timeSlot);

    const slots = availableSlots.map(slot => ({
      time: slot,
      isBooked: bookedSlots.includes(slot),
      isBlocked: blockedSlots.includes(slot),
      isAvailable: !bookedSlots.includes(slot) && !blockedSlots.includes(slot),
    }));

    res.json({ success: true, slots });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/appointments/book
const bookAppointment = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ success: false, message: 'Booking is unavailable because the database is not connected.' });
    }

    const { patientName, phone, email, age, gender, date, timeSlot, reason } = req.body;

    // Check slot availability
    const existing = await Appointment.findOne({
      date,
      timeSlot,
      status: { $in: ['pending', 'approved'] }
    });

    if (existing) {
      return res.status(409).json({ success: false, message: 'This time slot is already booked. Please choose another.' });
    }

    const appointment = await Appointment.create({ patientName, phone, email, age, gender, date, timeSlot, reason });

    res.status(201).json({ success: true, message: 'Appointment booked successfully! We will confirm your slot soon.', appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/appointments/my?email=...  (public – user checks own appointments)
const getMyAppointments = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ success: false, message: 'Database not connected.' });
    }
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });

    const appointments = await Appointment.find({ email: email.toLowerCase().trim() })
      .sort({ createdAt: -1 });

    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/appointments  (admin)
const getAllAppointments = async (req, res) => {
  try {
    const { status, date, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;
    if (search) {
      filter.$or = [
        { patientName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await Appointment.countDocuments(filter);
    const appointments = await Appointment.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, appointments, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/appointments/:id/status  (admin)
const updateStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/appointments/:id  (admin)
const deleteAppointment = async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Appointment deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getSlots, bookAppointment, getMyAppointments, getAllAppointments, updateStatus, deleteAppointment };
