const express = require('express');
const router = express.Router();
const { getFavorites, toggleFavorite, removeFavorite } = require('../controllers/favoriteController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/').get(getFavorites).post(toggleFavorite);
router.route('/:id').delete(removeFavorite);

module.exports = router;
