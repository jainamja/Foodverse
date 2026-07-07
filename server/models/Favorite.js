const mongoose = require('mongoose');

/**
 * Favorite Model
 * Allows users to favorite foods and restaurants
 */
const FavoriteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  food: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
  },
  type: {
    type: String,
    enum: ['food', 'restaurant'],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent duplicate favorites
FavoriteSchema.index(
  { user: 1, food: 1 },
  {
    unique: true,
    partialFilterExpression: { food: { $exists: true, $ne: null } },
  }
);
FavoriteSchema.index(
  { user: 1, restaurant: 1 },
  {
    unique: true,
    partialFilterExpression: { restaurant: { $exists: true, $ne: null } },
  }
);

module.exports = mongoose.model('Favorite', FavoriteSchema);
