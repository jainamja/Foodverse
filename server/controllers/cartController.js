const Cart = require('../models/Cart');
const Food = require('../models/Food');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Get user's cart
 * @route   GET /api/cart
 * @access  Private
 */
exports.getCart = asyncHandler(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user.id }).populate(
    'items.food',
    'name image price isAvailable'
  );

  if (!cart) {
    cart = { items: [], totalPrice: 0 };
  }

  res.status(200).json({
    success: true,
    data: cart,
  });
});

/**
 * @desc    Add item to cart
 * @route   POST /api/cart
 * @access  Private
 */
exports.addToCart = asyncHandler(async (req, res, next) => {
  const { foodId, name, image, price, quantity = 1, restaurant } = req.body;

  if (!foodId) {
    return next(new ErrorResponse('Food ID is required', 400));
  }

  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    cart = new Cart({ user: req.user.id, items: [] });
  }

  // Check if item already exists in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.food.toString() === foodId
  );

  if (existingItemIndex > -1) {
    // Increment quantity
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    // Add new item
    cart.items.push({
      food: foodId,
      name,
      image,
      price,
      quantity,
      restaurant,
    });
  }

  await cart.save();

  // Populate and return
  cart = await Cart.findById(cart._id).populate(
    'items.food',
    'name image price isAvailable'
  );

  res.status(200).json({
    success: true,
    message: 'Item added to cart',
    data: cart,
  });
});

/**
 * @desc    Update cart item quantity
 * @route   PUT /api/cart/:itemId
 * @access  Private
 */
exports.updateCartItem = asyncHandler(async (req, res, next) => {
  const { quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    return next(new ErrorResponse('Cart not found', 404));
  }

  const itemIndex = cart.items.findIndex(
    (item) => item._id.toString() === req.params.itemId
  );

  if (itemIndex === -1) {
    return next(new ErrorResponse('Item not found in cart', 404));
  }

  if (quantity <= 0) {
    // Remove item if quantity is 0 or less
    cart.items.splice(itemIndex, 1);
  } else {
    cart.items[itemIndex].quantity = quantity;
  }

  await cart.save();

  cart = await Cart.findById(cart._id).populate(
    'items.food',
    'name image price isAvailable'
  );

  res.status(200).json({
    success: true,
    message: 'Cart updated',
    data: cart,
  });
});

/**
 * @desc    Remove item from cart
 * @route   DELETE /api/cart/:itemId
 * @access  Private
 */
exports.removeCartItem = asyncHandler(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user.id });

  if (!cart) {
    return next(new ErrorResponse('Cart not found', 404));
  }

  cart.items = cart.items.filter(
    (item) => item._id.toString() !== req.params.itemId
  );

  await cart.save();

  cart = await Cart.findById(cart._id).populate(
    'items.food',
    'name image price isAvailable'
  );

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
    data: cart,
  });
});

/**
 * @desc    Clear entire cart
 * @route   DELETE /api/cart
 * @access  Private
 */
exports.clearCart = asyncHandler(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user.id });

  if (cart) {
    cart.items = [];
    await cart.save();
  }

  res.status(200).json({
    success: true,
    message: 'Cart cleared',
    data: { items: [], totalPrice: 0 },
  });
});
