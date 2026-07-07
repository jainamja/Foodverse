const mongoose = require('mongoose');

/**
 * Restaurant Model
 * Represents a food establishment on the platform
 */
const RestaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a restaurant name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters'],
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
  },
  logo: {
    type: String,
  },
  coverImage: {
    type: String,
  },
  cuisine: {
    type: [String],
    default: [],
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, trim: true, default: 'Mumbai' },
    state: { type: String, trim: true, default: 'Maharashtra' },
    zipCode: { type: String, trim: true },
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
    },
    coordinates: {
      type: [Number],
    },
  },
  phone: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  rating: {
    type: Number,
    default: 0,
    min: [0, 'Rating must be at least 0'],
    max: [5, 'Rating cannot be more than 5'],
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  deliveryTime: {
    type: String,
    default: '30-45 min',
  },
  deliveryFee: {
    type: Number,
    default: 49,
  },
  minOrder: {
    type: Number,
    default: 199,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Restaurant must have an owner'],
  },
  categories: {
    type: [String],
    default: [],
  },
  foodType: {
    type: String,
    enum: ['veg', 'egg', 'nonveg', 'both'],
    default: 'both',
  },
  openingHours: {
    type: Map,
    of: String,
    default: {
      monday: '9:00 AM - 11:00 PM',
      tuesday: '9:00 AM - 11:00 PM',
      wednesday: '9:00 AM - 11:00 PM',
      thursday: '9:00 AM - 11:00 PM',
      friday: '9:00 AM - 12:00 AM',
      saturday: '10:00 AM - 12:00 AM',
      sunday: '10:00 AM - 11:00 PM',
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for common queries
RestaurantSchema.index({ name: 'text' });
RestaurantSchema.index({ cuisine: 1 });
RestaurantSchema.index({ isActive: 1, isFeatured: 1 });
RestaurantSchema.index({ owner: 1 });

module.exports = mongoose.model('Restaurant', RestaurantSchema);
