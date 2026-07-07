const Review = require('../models/Review');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get reviews for a food item
 * @route   GET /api/reviews/food/:foodId
 * @access  Public
 */
exports.getFoodReviews = asyncHandler(async (req, res, next) => {
  const reviews = await Review.find({ food: req.params.foodId })
    .populate('user', 'name avatar')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});

/**
 * @desc    Get reviews for a restaurant
 * @route   GET /api/reviews/restaurant/:restaurantId
 * @access  Public
 */
exports.getRestaurantReviews = asyncHandler(async (req, res, next) => {
  const reviews = await Review.find({ restaurant: req.params.restaurantId })
    .populate('user', 'name avatar')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});

/**
 * @desc    Create review
 * @route   POST /api/reviews
 * @access  Private
 */
exports.createReview = asyncHandler(async (req, res, next) => {
  const { food, restaurant, rating, comment } = req.body;

  // Build query to check for existing review
  const dupQuery = { user: req.user.id };
  if (food) dupQuery.food = food;
  if (restaurant) dupQuery.restaurant = restaurant;

  const existingReview = await Review.findOne(dupQuery);
  if (existingReview) {
    return next(new ErrorResponse('You have already reviewed this item', 400));
  }

  const review = await Review.create({
    user: req.user.id,
    food: food || undefined,
    restaurant: restaurant || undefined,
    rating,
    comment,
  });

  const populatedReview = await Review.findById(review._id).populate(
    'user',
    'name avatar'
  );

  res.status(201).json({
    success: true,
    message: 'Review added successfully',
    data: populatedReview,
  });
});

/**
 * @desc    Update review
 * @route   PUT /api/reviews/:id
 * @access  Private
 */
exports.updateReview = asyncHandler(async (req, res, next) => {
  let review = await Review.findById(req.params.id);

  if (!review) {
    return next(new ErrorResponse('Review not found', 404));
  }

  if (review.user.toString() !== req.user.id) {
    return next(new ErrorResponse('Not authorized to update this review', 403));
  }

  review.rating = req.body.rating || review.rating;
  review.comment = req.body.comment !== undefined ? req.body.comment : review.comment;
  await review.save();

  const populatedReview = await Review.findById(review._id).populate(
    'user',
    'name avatar'
  );

  res.status(200).json({
    success: true,
    message: 'Review updated',
    data: populatedReview,
  });
});

/**
 * @desc    Delete review
 * @route   DELETE /api/reviews/:id
 * @access  Private
 */
exports.deleteReview = asyncHandler(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(new ErrorResponse('Review not found', 404));
  }

  // Owner or admin can delete
  if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to delete this review', 403));
  }

  await review.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Review deleted',
    data: {},
  });
});
