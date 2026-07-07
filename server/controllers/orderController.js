const Order = require('../models/Order');
const Cart = require('../models/Cart');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

/**
 * @desc    Create order from cart
 * @route   POST /api/orders
 * @access  Private
 */
exports.createOrder = asyncHandler(async (req, res, next) => {
  const { deliveryAddress, paymentMethod = 'cod', notes } = req.body;

  // Validate delivery address
  if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city ||
      !deliveryAddress.state || !deliveryAddress.zipCode || !deliveryAddress.phone) {
    return next(new ErrorResponse('Complete delivery address is required', 400));
  }

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user.id });

  if (!cart || cart.items.length === 0) {
    return next(new ErrorResponse('Cart is empty', 400));
  }

  // Calculate totals
  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );
  const deliveryFee = 49;
  const tax = Math.round(subtotal * 0.05 * 100) / 100; // 5% tax
  const totalAmount = subtotal + deliveryFee + tax;

  // Create order
  const order = await Order.create({
    user: req.user.id,
    items: cart.items.map((item) => ({
      food: item.food,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
      restaurant: item.restaurant,
    })),
    deliveryAddress,
    paymentMethod,
    subtotal,
    deliveryFee,
    tax,
    totalAmount,
    notes,
  });

  // Clear cart after order is placed
  cart.items = [];
  await cart.save();

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: order,
  });
});

/**
 * @desc    Get user's orders
 * @route   GET /api/orders
 * @access  Private
 */
exports.getUserOrders = asyncHandler(async (req, res, next) => {
  const orders = await Order.find({ user: req.user.id })
    .sort('-createdAt')
    .populate('items.restaurant', 'name');

  res.status(200).json({
    success: true,
    count: orders.length,
    data: orders,
  });
});

/**
 * @desc    Get single order
 * @route   GET /api/orders/:id
 * @access  Private
 */
exports.getOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email')
    .populate('items.restaurant', 'name');

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  // Verify ownership unless admin
  if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to view this order', 403));
  }

  res.status(200).json({
    success: true,
    data: order,
  });
});

/**
 * @desc    Cancel order
 * @route   PUT /api/orders/:id/cancel
 * @access  Private
 */
exports.cancelOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  // Verify ownership
  if (order.user.toString() !== req.user.id) {
    return next(new ErrorResponse('Not authorized to cancel this order', 403));
  }

  // Can only cancel if placed or confirmed
  if (!['placed', 'confirmed'].includes(order.orderStatus)) {
    return next(
      new ErrorResponse(
        `Order cannot be cancelled in '${order.orderStatus}' status`,
        400
      )
    );
  }

  order.orderStatus = 'cancelled';
  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order cancelled successfully',
    data: order,
  });
});

/**
 * @desc    Get all orders (admin)
 * @route   GET /api/orders/admin/all
 * @access  Private (Admin)
 */
exports.getAllOrders = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 20, status } = req.query;
  const query = {};

  if (status) query.orderStatus = status;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;
  const total = await Order.countDocuments(query);

  const orders = await Order.find(query)
    .populate('user', 'name email')
    .populate('items.restaurant', 'name')
    .sort('-createdAt')
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: orders.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: orders,
  });
});

/**
 * @desc    Update order status
 * @route   PUT /api/orders/:id/status
 * @access  Private (Admin/Owner)
 */
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { orderStatus, paymentStatus } = req.body;

  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }

  if (orderStatus) order.orderStatus = orderStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;

  await order.save();

  res.status(200).json({
    success: true,
    message: 'Order status updated',
    data: order,
  });
});
