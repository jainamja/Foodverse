const mongoose = require('mongoose');
const Food = require('../models/Food');
const Restaurant = require('../models/Restaurant');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Global search for foods and restaurants with grouping and geolocation
 * @route   GET /api/search?q=query&lat=X&lng=Y
 * @access  Public
 */
exports.globalSearch = asyncHandler(async (req, res, next) => {
  const { 
    q, lat, lng, sort, isVeg, type,
    minPrice, maxPrice, rating, deliveryTime 
  } = req.query;

  if (!q || q.trim() === '') {
    return res.status(200).json({ success: true, data: [] });
  }

  const regex = new RegExp(q, 'i');

  // 1. Find matched foods to get restaurant IDs and food highlights
  const foodQuery = { isAvailable: true, $or: [{ name: regex }, { category: regex }] };
  
  if (type === 'veg') foodQuery.foodType = 'veg';
  else if (type === 'egg') foodQuery.foodType = 'egg';
  else if (type === 'nonveg') foodQuery.foodType = 'nonveg';

  if (minPrice || maxPrice) {
    foodQuery.price = {};
    if (minPrice) foodQuery.price.$gte = Number(minPrice);
    if (maxPrice) foodQuery.price.$lte = Number(maxPrice);
  }

  const matchedFoods = await Food.find(foodQuery)
    .select('name price image restaurant category isVeg')
    .lean();

  const matchedRestaurantIds = [];
  const foodHighlights = {};

  matchedFoods.forEach(food => {
    const rId = food.restaurant.toString();
    if (!foodHighlights[rId]) {
      foodHighlights[rId] = [];
      matchedRestaurantIds.push(new mongoose.Types.ObjectId(rId));
    }
    foodHighlights[rId].push(food);
  });

  // 2. Build Restaurant Aggregation Pipeline
  const pipeline = [];

  // $geoNear MUST be the first stage
  if (lat && lng && !isNaN(parseFloat(lat)) && !isNaN(parseFloat(lng))) {
    pipeline.push({
      $geoNear: {
        near: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
        distanceField: 'distance',
        maxDistance: 50000, // 50km
        spherical: true,
        distanceMultiplier: 0.001 // Convert to km
      }
    });
  }

  // Match restaurants based on query OR having matched foods
  const matchStage = { isActive: true };
  matchStage.$or = [
    { name: regex },
    { cuisine: regex },
    { _id: { $in: matchedRestaurantIds } }
  ];

  if (type === 'veg') {
    matchStage.foodType = { $in: ['veg', 'both'] };
  } else if (type === 'egg') {
    matchStage.foodType = { $in: ['egg', 'nonveg', 'both'] };
  } else if (type === 'nonveg') {
    matchStage.foodType = { $in: ['nonveg', 'both'] };
  }

  // Additional Filters
  if (rating) matchStage.rating = { $gte: Number(rating) };

  pipeline.push({ $match: matchStage });

  // Sorting
  let sortStage = {};
  if (sort === 'nearest' && lat && lng) {
    sortStage = { distance: 1 }; // already sorted by geoNear, but just in case
  } else if (sort === 'rating') {
    sortStage = { rating: -1 };
  } else if (sort === 'fastest') {
    sortStage = { deliveryTime: 1 };
  } else {
    // Relevance / Default: if lat/lng exists, geoNear auto-sorts by nearest
    // Otherwise sort by rating
    if (!(lat && lng)) sortStage = { rating: -1 };
  }
  
  if (Object.keys(sortStage).length > 0) {
      pipeline.push({ $sort: sortStage });
  }

  pipeline.push({ $limit: 20 }); // Pagination can be added later

  const restaurants = await Restaurant.aggregate(pipeline);

  // 3. Attach food highlights to restaurants
  const results = restaurants.map(r => {
    r.matchedFoods = foodHighlights[r._id.toString()] || [];
    if (r.matchedFoods.length > 0) {
      r.startingPrice = Math.min(...r.matchedFoods.map(f => f.price));
      r.matchType = 'food';
    } else {
      r.matchType = 'restaurant';
    }
    
    // Default distance if no location was provided
    if (r.distance) {
        r.distanceFormatted = r.distance < 1 ? `${(r.distance * 1000).toFixed(0)}m` : `${r.distance.toFixed(1)} km`;
    } else {
        r.distanceFormatted = 'N/A';
    }

    return r;
  });

  // Sort by price if requested (requires sorting post-aggregation since price is derived)
  if (sort === 'price-low') {
      results.sort((a, b) => (a.startingPrice || 9999) - (b.startingPrice || 9999));
  } else if (sort === 'price-high') {
      results.sort((a, b) => (b.startingPrice || 0) - (a.startingPrice || 0));
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results,
  });
});

/**
 * @desc    Get live search suggestions (autocomplete)
 * @route   GET /api/search/suggestions?q=query
 * @access  Public
 */
exports.getSuggestions = asyncHandler(async (req, res, next) => {
  const { q } = req.query;

  if (!q || q.trim() === '') {
    return res.status(200).json({ success: true, data: [] });
  }

  const regex = new RegExp(q, 'i');

  const [foods, restaurants, categories] = await Promise.all([
    Food.find({ name: regex, isAvailable: true }).select('name image').limit(4).lean(),
    Restaurant.find({ name: regex, isActive: true }).select('name image cuisine').limit(4).lean(),
    Food.distinct('category', { category: regex }).lean()
  ]);

  const suggestions = [];

  restaurants.forEach(r => {
    suggestions.push({ type: 'restaurant', id: r._id, text: r.name, image: r.image, subtext: r.cuisine.join(', ') });
  });

  foods.forEach(f => {
    // Deduplicate foods by name so we don't show "Pizza" 5 times
    if (!suggestions.some(s => s.text.toLowerCase() === f.name.toLowerCase() && s.type === 'food')) {
        suggestions.push({ type: 'food', id: f._id, text: f.name, image: f.image });
    }
  });

  categories.slice(0, 3).forEach(c => {
    suggestions.push({ type: 'category', text: c });
  });

  res.status(200).json({
    success: true,
    data: suggestions.slice(0, 8),
  });
});
