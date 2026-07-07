const Favorite = require('../models/Favorite');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get user's favorites
 * @route   GET /api/favorites
 * @access  Private
 */
exports.getFavorites = asyncHandler(async (req, res, next) => {
  const favorites = await Favorite.find({ user: req.user.id })
    .populate('food', 'name image price rating restaurant category isVeg')
    .populate('restaurant', 'name image rating cuisine deliveryTime deliveryFee')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: favorites.length,
    data: favorites,
  });
});

/**
 * @desc    Toggle favorite (add/remove)
 * @route   POST /api/favorites
 * @access  Private
 */
exports.toggleFavorite = asyncHandler(async (req, res, next) => {
  const { food, restaurant, type } = req.body;

  if (!type || !['food', 'restaurant'].includes(type)) {
    return next(new ErrorResponse('Type must be food or restaurant', 400));
  }

  const query = { user: req.user.id, type };
  if (type === 'food') {
    if (!food) return next(new ErrorResponse('Food ID is required', 400));
    query.food = food;
  } else {
    if (!restaurant) return next(new ErrorResponse('Restaurant ID is required', 400));
    query.restaurant = restaurant;
  }

  // Check if already favorited
  const existing = await Favorite.findOne(query);

  if (existing) {
    await Favorite.findByIdAndDelete(existing._id);
    return res.status(200).json({
      success: true,
      favorited: false,
      message: 'Removed from favorites',
    });
  }

  const favorite = await Favorite.create(query);

  res.status(201).json({
    success: true,
    favorited: true,
    message: 'Added to favorites',
    data: favorite,
  });
});

/**
 * @desc    Remove a favorite
 * @route   DELETE /api/favorites/:id
 * @access  Private
 */
exports.removeFavorite = asyncHandler(async (req, res, next) => {
  const favorite = await Favorite.findById(req.params.id);

  if (!favorite) {
    return next(new ErrorResponse('Favorite not found', 404));
  }

  if (favorite.user.toString() !== req.user.id) {
    return next(new ErrorResponse('Not authorized', 403));
  }

  await Favorite.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Favorite removed',
    data: {},
  });
});
