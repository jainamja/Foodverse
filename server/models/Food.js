const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a food name'],
    trim: true,
    maxlength: [150, 'Name cannot exceed 150 characters'],
  },
  localName: {
    type: String,
    trim: true,
  },
  englishName: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
  },
  thumbnail: {
    type: String,
  },
  images: {
    type: [String],
    default: [],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  originalPrice: {
    type: Number,
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    trim: true,
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: [true, 'Food must belong to a restaurant'],
  },
  ingredients: {
    type: [String],
    default: [],
  },
  allergens: {
    type: [String],
    default: [],
  },
  servingSize: {
    type: String,
    trim: true,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  foodType: {
    type: String,
    enum: ['veg', 'egg', 'nonveg'],
    default: 'veg',
  },
  isJain: {
    type: Boolean,
    default: false,
  },
  isVegan: {
    type: Boolean,
    default: false,
  },
  isMillet: {
    type: Boolean,
    default: false,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isPopular: {
    type: Boolean,
    default: false,
  },
  preparationTime: {
    type: String,
    default: '20-30 min',
  },
  countryOfOrigin: {
    type: String,
    trim: true,
  },
  stateRegion: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
  },
  spiceLevel: {
    type: String,
    enum: ['None', 'Mild', 'Medium', 'Spicy', 'Extra Spicy'],
    default: 'Medium',
  },
  calories: {
    type: Number,
  },
  popularityScore: {
    type: Number,
    min: 0,
    max: 100,
    default: 50,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for efficient queries
FoodSchema.index({ name: 'text', localName: 'text', category: 'text' });
FoodSchema.index({ category: 1, restaurant: 1 });
FoodSchema.index({ isAvailable: 1, isFeatured: 1, isPopular: 1 });
FoodSchema.index({ foodType: 1 });

module.exports = mongoose.model('Food', FoodSchema);
