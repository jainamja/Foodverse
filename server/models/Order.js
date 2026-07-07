const mongoose = require('mongoose');

/**
 * Order Model
 * Tracks customer orders with status, payment, and delivery info
 */
const OrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  orderNumber: {
    type: String,
    unique: true,
  },
  items: [
    {
      food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
      name: { type: String, required: true },
      image: { type: String },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
      restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
    },
  ],
  deliveryAddress: {
    street: { type: String, required: [true, 'Street is required'] },
    city: { type: String, required: [true, 'City is required'] },
    state: { type: String, required: [true, 'State is required'] },
    zipCode: { type: String, required: [true, 'Zip code is required'] },
    phone: { type: String, required: [true, 'Phone is required'] },
  },
  paymentMethod: {
    type: String,
    enum: ['cod', 'razorpay', 'card'],
    default: 'cod',
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending',
  },
  orderStatus: {
    type: String,
    enum: [
      'placed',
      'confirmed',
      'preparing',
      'out_for_delivery',
      'delivered',
      'cancelled',
    ],
    default: 'placed',
  },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 49 },
  tax: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  notes: { type: String },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes
OrderSchema.index({ user: 1, createdAt: -1 });
OrderSchema.index({ orderStatus: 1 });

// Auto-generate order number before save
OrderSchema.pre('save', function (next) {
  if (!this.orderNumber) {
    this.orderNumber =
      'FV-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model('Order', OrderSchema);
