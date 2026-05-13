const express = require('express');
const router = express.Router();
const { getSlots, bookAppointment, getMyAppointments, getAllAppointments, updateStatus, deleteAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/slots/:date', getSlots);
router.post('/book', bookAppointment);
router.get('/', protect, getAllAppointments);
router.get('/my', getMyAppointments);
router.patch('/:id/status', protect, updateStatus);
router.delete('/:id', protect, deleteAppointment);

module.exports = router;
