const mongoose = require('mongoose');

/**
 * Review Model
 * Supports reviews for both foods and restaurants
 * Automatically recalculates average ratings on save/delete
 */
const ReviewSchema = new mongoose.Schema({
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
  rating: {
    type: Number,
    required: [true, 'Please add a rating'],
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    trim: true,
    maxlength: [500, 'Comment cannot exceed 500 characters'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent duplicate reviews: one review per user per food/restaurant
ReviewSchema.index(
  { user: 1, food: 1 },
  {
    unique: true,
    partialFilterExpression: { food: { $exists: true, $ne: null } },
  }
);
ReviewSchema.index(
  { user: 1, restaurant: 1 },
  {
    unique: true,
    partialFilterExpression: { restaurant: { $exists: true, $ne: null } },
  }
);

/**
 * Static method to calculate and update average rating
 * @param {ObjectId} targetId - ID of the food or restaurant
 * @param {string} targetType - 'food' or 'restaurant'
 */
ReviewSchema.statics.calcAverageRating = async function (
  targetId,
  targetType
) {
  const Model =
    targetType === 'food'
      ? mongoose.model('Food')
      : mongoose.model('Restaurant');
  const field = targetType === 'food' ? 'food' : 'restaurant';

  const stats = await this.aggregate([
    { $match: { [field]: targetId } },
    {
      $group: {
        _id: null,
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await Model.findByIdAndUpdate(targetId, {
      rating: Math.round(stats[0].avgRating * 10) / 10,
      numReviews: stats[0].count,
    });
  } else {
    await Model.findByIdAndUpdate(targetId, { rating: 0, numReviews: 0 });
  }
};

// Recalculate ratings after saving a review
ReviewSchema.post('save', async function () {
  if (this.food) await this.constructor.calcAverageRating(this.food, 'food');
  if (this.restaurant)
    await this.constructor.calcAverageRating(this.restaurant, 'restaurant');
});

// Recalculate ratings after deleting a review
ReviewSchema.post('deleteOne', { document: true, query: false }, async function () {
  if (this.food) await this.constructor.calcAverageRating(this.food, 'food');
  if (this.restaurant)
    await this.constructor.calcAverageRating(this.restaurant, 'restaurant');
});

module.exports = mongoose.model('Review', ReviewSchema);
