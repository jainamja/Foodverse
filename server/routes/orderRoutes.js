const express = require('express');
const router = express.Router();
const {
  createOrder, getUserOrders, getOrder,
  cancelOrder, getAllOrders, updateOrderStatus,
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All order routes require authentication

// Admin route must be before /:id
router.get('/admin/all', authorize('admin'), getAllOrders);

router.route('/').get(getUserOrders).post(createOrder);
router.route('/:id').get(getOrder);
router.put('/:id/cancel', cancelOrder);
router.put('/:id/status', authorize('admin', 'owner'), updateOrderStatus);

module.exports = router;
