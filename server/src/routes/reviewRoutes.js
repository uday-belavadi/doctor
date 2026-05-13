const express = require('express');
const router = express.Router();
const { getReviews, getAllReviews, createReview, approveReview, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getReviews);
router.get('/all', protect, getAllReviews);
router.post('/', createReview);
router.patch('/:id/approve', protect, approveReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
