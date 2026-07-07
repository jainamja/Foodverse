const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');

const updateFoodTypes = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    const restaurants = await Restaurant.find();
    console.log(`Found ${restaurants.length} restaurants. Updating foodTypes...`);

    let updatedCount = 0;

    // Process in chunks to avoid overwhelming memory
    for (let r of restaurants) {
      const foods = await Food.find({ restaurant: r._id }).select('isVeg').lean();
      
      let foodType = 'both';
      
      if (foods.length > 0) {
        const allVeg = foods.every(f => f.isVeg === true);
        const allNonVeg = foods.every(f => f.isVeg === false);
        
        if (allVeg) foodType = 'veg';
        else if (allNonVeg) foodType = 'nonveg';
      }

      await Restaurant.updateOne({ _id: r._id }, { $set: { foodType } });
      updatedCount++;
      
      if (updatedCount % 100 === 0) {
        console.log(`Updated ${updatedCount} restaurants...`);
      }
    }

    console.log('\x1b[32m✅ Successfully updated foodTypes for all restaurants!\x1b[0m');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

updateFoodTypes();
