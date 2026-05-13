const express = require('express');
const router = express.Router();
const { login, getStats, getSlotConfig, updateSlotConfig } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/stats', protect, getStats);
router.get('/slots/:date', protect, getSlotConfig);
router.put('/slots/:date', protect, updateSlotConfig);

module.exports = router;
