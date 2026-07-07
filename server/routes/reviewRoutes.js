const express = require('express');
const router = express.Router();
const {
  getFoodReviews, getRestaurantReviews,
  createReview, updateReview, deleteReview,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/food/:foodId', getFoodReviews);
router.get('/restaurant/:restaurantId', getRestaurantReviews);

// Protected routes
router.post('/', protect, createReview);
router.route('/:id').put(protect, updateReview).delete(protect, deleteReview);

module.exports = router;
