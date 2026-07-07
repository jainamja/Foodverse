const Food = require('../models/Food');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get all foods with search, filter, sort, pagination
 * @route   GET /api/foods
 * @access  Public
 */
exports.getFoods = asyncHandler(async (req, res, next) => {
  const {
    search, category, restaurant, isVeg, isAvailable,
    isFeatured, isPopular, minPrice, maxPrice,
    type, // 'veg', 'nonveg', or 'all'
    sort, page = 1, limit = 12,
  } = req.query;

  const query = {};

  if (search) query.name = { $regex: search, $options: 'i' };
  if (category) query.category = { $regex: new RegExp(`^${category}$`, 'i') };
  if (restaurant) query.restaurant = restaurant;
  
  if (type === 'veg') query.foodType = 'veg';
  else if (type === 'egg') query.foodType = 'egg';
  else if (type === 'nonveg') query.foodType = 'nonveg';

  if (isAvailable !== undefined) query.isAvailable = isAvailable === 'true';
  if (isFeatured !== undefined) query.isFeatured = isFeatured === 'true';
  if (isPopular !== undefined) query.isPopular = isPopular === 'true';

  // Price range filter
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  // Sorting
  let sortBy = '-createdAt';
  if (sort) {
    const sortMap = {
      'price-low': 'price',
      'price-high': '-price',
      rating: '-rating',
      name: 'name',
      newest: '-createdAt',
    };
    sortBy = sortMap[sort] || sort;
  }

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;

  const total = await Food.countDocuments(query);
  const foods = await Food.find(query)
    .populate('restaurant', 'name image deliveryTime deliveryFee')
    .sort(sortBy)
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: foods.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: foods,
  });
});

/**
 * @desc    Get single food item
 * @route   GET /api/foods/:id
 * @access  Public
 */
exports.getFood = asyncHandler(async (req, res, next) => {
  const food = await Food.findById(req.params.id).populate(
    'restaurant',
    'name image deliveryTime deliveryFee rating'
  );

  if (!food) {
    return next(new ErrorResponse('Food item not found', 404));
  }

  res.status(200).json({
    success: true,
    data: food,
  });
});

/**
 * @desc    Get foods by restaurant
 * @route   GET /api/foods/restaurant/:restaurantId
 * @access  Public
 */
exports.getFoodsByRestaurant = asyncHandler(async (req, res, next) => {
  const { category, type } = req.query;
  const query = { restaurant: req.params.restaurantId };

  if (category) {
    query.category = { $regex: new RegExp(`^${category}$`, 'i') };
  }
  if (type === 'veg') query.foodType = 'veg';
  else if (type === 'egg') query.foodType = 'egg';
  else if (type === 'nonveg') query.foodType = 'nonveg';

  const foods = await Food.find(query)
    .populate('restaurant', 'name')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    count: foods.length,
    data: foods,
  });
});

/**
 * @desc    Create food item
 * @route   POST /api/foods
 * @access  Private (Owner/Admin)
 */
exports.createFood = asyncHandler(async (req, res, next) => {
  const food = await Food.create(req.body);

  res.status(201).json({
    success: true,
    message: 'Food item created successfully',
    data: food,
  });
});

/**
 * @desc    Update food item
 * @route   PUT /api/foods/:id
 * @access  Private (Owner/Admin)
 */
exports.updateFood = asyncHandler(async (req, res, next) => {
  let food = await Food.findById(req.params.id);

  if (!food) {
    return next(new ErrorResponse('Food item not found', 404));
  }

  food = await Food.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Food item updated successfully',
    data: food,
  });
});

/**
 * @desc    Delete food item
 * @route   DELETE /api/foods/:id
 * @access  Private (Owner/Admin)
 */
exports.deleteFood = asyncHandler(async (req, res, next) => {
  const food = await Food.findById(req.params.id);

  if (!food) {
    return next(new ErrorResponse('Food item not found', 404));
  }

  await Food.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Food item deleted',
    data: {},
  });
});
