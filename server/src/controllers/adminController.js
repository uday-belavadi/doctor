const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Appointment = require('../models/Appointment');
const SlotConfig = require('../models/SlotConfig');

// POST /api/admin/login
const login = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const loginId = (email || username || '').toLowerCase().trim();
    const admin = await Admin.findOne({ $or: [{ username: loginId }, { email: loginId }] });
    if (!admin) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '8h' }
    );

    res.json({ success: true, token, username: admin.username });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [total, pending, approved, rejected] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: 'pending' }),
      Appointment.countDocuments({ status: 'approved' }),
      Appointment.countDocuments({ status: 'rejected' }),
    ]);

    // Appointments by day (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentAppointments = await Appointment.find({
      createdAt: { $gte: sevenDaysAgo }
    }).select('date status createdAt');

    // Group by date
    const byDate = {};
    recentAppointments.forEach(a => {
      const d = a.date;
      if (!byDate[d]) byDate[d] = { date: d, total: 0, approved: 0, pending: 0, rejected: 0 };
      byDate[d].total++;
      byDate[d][a.status]++;
    });

    // Today's appointments
    const today = new Date().toISOString().split('T')[0];
    const todayCount = await Appointment.countDocuments({ date: today });

    res.json({
      success: true,
      stats: { total, pending, approved, rejected, todayCount },
      chartData: Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date))
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/slots/:date
const getSlotConfig = async (req, res) => {
  try {
    const { date } = req.params;
    const config = await SlotConfig.findOne({ date });
    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/admin/slots/:date
const updateSlotConfig = async (req, res) => {
  try {
    const { date } = req.params;
    const { slots, blockedSlots } = req.body;
    const config = await SlotConfig.findOneAndUpdate(
      { date },
      { slots, blockedSlots },
      { upsert: true, new: true }
    );
    res.json({ success: true, config });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { login, getStats, getSlotConfig, updateSlotConfig };
