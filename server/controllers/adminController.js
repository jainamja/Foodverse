const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const Order = require('../models/Order');
const asyncHandler = require('../middleware/asyncHandler');

/**
 * @desc    Get admin dashboard stats
 * @route   GET /api/admin/stats
 * @access  Private (Admin)
 */
exports.getStats = asyncHandler(async (req, res, next) => {
  const [totalUsers, totalRestaurants, totalFoods, totalOrders] =
    await Promise.all([
      User.countDocuments(),
      Restaurant.countDocuments(),
      Food.countDocuments(),
      Order.countDocuments(),
    ]);

  // Total revenue from delivered orders
  const revenueResult = await Order.aggregate([
    { $match: { orderStatus: 'delivered' } },
    { $group: { _id: null, total: { $sum: '$totalAmount' } } },
  ]);
  const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

  // Recent 10 orders
  const recentOrders = await Order.find()
    .populate('user', 'name email')
    .sort('-createdAt')
    .limit(10);

  // Orders grouped by status
  const ordersByStatus = await Order.aggregate([
    { $group: { _id: '$orderStatus', count: { $sum: 1 } } },
  ]);

  // Revenue by month (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const revenueByMonth = await Order.aggregate([
    {
      $match: {
        orderStatus: 'delivered',
        createdAt: { $gte: sixMonthsAgo },
      },
    },
    {
      $group: {
        _id: {
          month: { $month: '$createdAt' },
          year: { $year: '$createdAt' },
        },
        revenue: { $sum: '$totalAmount' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalUsers,
      totalRestaurants,
      totalFoods,
      totalOrders,
      totalRevenue,
      recentOrders,
      ordersByStatus,
      revenueByMonth,
    },
  });
});

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private (Admin)
 */
exports.getUsers = asyncHandler(async (req, res, next) => {
  const { page = 1, limit = 20 } = req.query;
  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);
  const skip = (pageNum - 1) * limitNum;
  const total = await User.countDocuments();

  const users = await User.find()
    .select('-password')
    .sort('-createdAt')
    .skip(skip)
    .limit(limitNum);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
    data: users,
  });
});

/**
 * @desc    Update user role
 * @route   PUT /api/admin/users/:id
 * @access  Private (Admin)
 */
exports.updateUserRole = asyncHandler(async (req, res, next) => {
  const { role } = req.body;

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    return res
      .status(404)
      .json({ success: false, message: 'User not found' });
  }

  res.status(200).json({
    success: true,
    message: 'User role updated',
    data: user,
  });
});

/**
 * @desc    Delete user
 * @route   DELETE /api/admin/users/:id
 * @access  Private (Admin)
 */
exports.deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res
      .status(404)
      .json({ success: false, message: 'User not found' });
  }

  res.status(200).json({
    success: true,
    message: 'User deleted',
    data: {},
  });
});
