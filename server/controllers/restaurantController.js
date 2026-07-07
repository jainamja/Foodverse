const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get all restaurants with search, filter, sort, pagination
 * @route   GET /api/restaurants
 * @access  Public
 */
exports.getRestaurants = asyncHandler(async (req, res, next) => {
  const {
    search,
    cuisine,
    isActive,
    isFeatured,
    sort,
    type, // 'veg', 'nonveg', or 'all'
    page = 1,
    limit = 12,
  } = req.query;

  const query = {};

  // Filter by diet type (veg/egg/nonveg)
  if (type === 'veg') {
    query.foodType = { $in: ['veg', 'both'] };
  } else if (type === 'egg') {
    query.foodType = { $in: ['egg', 'nonveg', 'both'] };
  } else if (type === 'nonveg') {
    query.foodType = { $in: ['nonveg', 'both'] };
  }

  // Search by name
  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }

  // Filter by cuisine
  if (cuisine) {
    query.cuisine = { $in: cuisine.split(',') };
  }

  // Filter by active status
  if (isActive !== undefined) {
    query.isActive = isActive === 'true';
  }

  // Filter by featured
  if (isFeatured !== undefined) {
    query.isFeatured = isFeatured === 'true';
  }

  // Sorting
  let sortBy = '-createdAt';
  if (sort) {
    const sortMap = {
      rating: '-rating',
      'delivery-time': 'deliveryTime',
      'delivery-fee': 'deliveryFee',
      name: 'name',
      newest: '-createdAt',
    };
    sortBy = sortMap[sort] || sort;
  }

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const total = await Restaurant.countDocuments(query);
  const restaurants = await Restaurant.find(query)
    .populate('owner', 'name')
    .sort(sortBy)
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: restaurants.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: restaurants,
  });
});

/**
 * @desc    Get single restaurant
 * @route   GET /api/restaurants/:id
 * @access  Public
 */
exports.getRestaurant = asyncHandler(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.id).populate(
    'owner',
    'name email'
  );

  if (!restaurant) {
    return next(new ErrorResponse('Restaurant not found', 404));
  }

  res.status(200).json({
    success: true,
    data: restaurant,
  });
});

/**
 * @desc    Create restaurant
 * @route   POST /api/restaurants
 * @access  Private (Owner/Admin)
 */
exports.createRestaurant = asyncHandler(async (req, res, next) => {
  req.body.owner = req.user.id;

  const restaurant = await Restaurant.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Restaurant created successfully',
    data: restaurant,
  });
});

/**
 * @desc    Update restaurant
 * @route   PUT /api/restaurants/:id
 * @access  Private (Owner/Admin)
 */
exports.updateRestaurant = asyncHandler(async (req, res, next) => {
  let restaurant = await Restaurant.findById(req.params.id);

  if (!restaurant) {
    return next(new ErrorResponse('Restaurant not found', 404));
  }

  // Verify ownership (unless admin)
  if (
    restaurant.owner.toString() !== req.user.id &&
    req.user.role !== 'admin'
  ) {
    return next(
      new ErrorResponse('Not authorized to update this restaurant', 403)
    );
  }

  restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Restaurant updated successfully',
    data: restaurant,
  });
});

/**
 * @desc    Delete restaurant
 * @route   DELETE /api/restaurants/:id
 * @access  Private (Admin)
 */
exports.deleteRestaurant = asyncHandler(async (req, res, next) => {
  const restaurant = await Restaurant.findById(req.params.id);

  if (!restaurant) {
    return next(new ErrorResponse('Restaurant not found', 404));
  }

  // Delete associated foods
  await Food.deleteMany({ restaurant: req.params.id });
  await Restaurant.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Restaurant and associated foods deleted',
    data: {},
  });
});
