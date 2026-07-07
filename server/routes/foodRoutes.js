const express = require('express');
const router = express.Router();
const {
  getFoods, getFood, getFoodsByRestaurant,
  createFood, updateFood, deleteFood,
} = require('../controllers/foodController');
const { protect, authorize } = require('../middleware/auth');

// Must be before /:id to avoid conflict
router.get('/restaurant/:restaurantId', getFoodsByRestaurant);

router
  .route('/')
  .get(getFoods)
  .post(protect, authorize('owner', 'admin'), createFood);

router
  .route('/:id')
  .get(getFood)
  .put(protect, authorize('owner', 'admin'), updateFood)
  .delete(protect, authorize('owner', 'admin'), deleteFood);

module.exports = router;
