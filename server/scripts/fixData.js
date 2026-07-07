const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Food = require('../models/Food');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

// Dietary Keywords
const nonVegKeywords = ['chicken', 'mutton', 'fish', 'prawn', 'meat', 'beef', 'pork', 'gosht', 'keema', 'seafood', 'shrimp', 'crab', 'sushi', 'sashimi', 'bacon', 'ham', 'lamb', 'rogan josh', 'nihari', 'korma', 'haleem'];
const eggKeywords = ['egg', 'anda', 'omelette', 'shakshuka'];
const vegKeywords = ['paneer', 'dal', 'chole', 'rajma', 'aloo', 'gobi', 'bhindi', 'palak', 'mushroom', 'tofu', 'soya', 'veg', 'dhokla', 'thepla', 'undhiyu', 'samosa', 'pav bhaji', 'dosa', 'idli', 'vada'];

// Expanded Specific Image Dictionary
const specificFoods = [
  // Pizzas
  { pattern: /Margherita Pizza/i, url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800" },
  { pattern: /Pepperoni Pizza/i, url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800" },
  // Indian Non-Veg
  { pattern: /Butter Chicken/i, url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800" },
  { pattern: /Chicken Biryani/i, url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" },
  { pattern: /Tandoori Chicken/i, url: "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=800" },
  { pattern: /Fish Tikka/i, url: "https://images.unsplash.com/photo-1599084924616-e9e03d408eb2?w=800" },
  { pattern: /Mutton/i, url: "https://images.unsplash.com/photo-1544025162-8360d80c3c86?w=800" },
  // Indian Veg
  { pattern: /Paneer Butter Masala/i, url: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800" },
  { pattern: /Kadai Paneer/i, url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800" },
  { pattern: /Veg Biryani/i, url: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800" },
  { pattern: /Masala Dosa/i, url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800" },
  { pattern: /Idli/i, url: "https://images.unsplash.com/photo-1589301773809-54da9d4e511b?w=800" },
  { pattern: /Sambar/i, url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800" },
  { pattern: /Dal Makhani/i, url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800" },
  { pattern: /Chole Bhature/i, url: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800" },
  { pattern: /Pav Bhaji/i, url: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800" },
  { pattern: /Samosa/i, url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800" }, // Proxy
  { pattern: /Naan/i, url: "https://images.unsplash.com/photo-1626777241320-f51957262088?w=800" },
  { pattern: /Dhokla/i, url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800" }, // Proxy
  // Asian
  { pattern: /Momo/i, url: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=800" },
  { pattern: /Sushi/i, url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800" },
  { pattern: /Ramen/i, url: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800" },
  { pattern: /Noodle/i, url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800" },
  // Western
  { pattern: /Cheeseburger/i, url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { pattern: /Veg Burger/i, url: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800" },
  { pattern: /Burger/i, url: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800" },
  { pattern: /Pasta Alfredo/i, url: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800" },
  { pattern: /Pasta/i, url: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800" },
  { pattern: /Steak/i, url: "https://images.unsplash.com/photo-1559564114-0610f7690623?w=800" },
  { pattern: /Tacos/i, url: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800" },
  { pattern: /Salad/i, url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800" },
  // Sweets
  { pattern: /Ice Cream/i, url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800" },
  { pattern: /Gulab Jamun/i, url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800" },
  { pattern: /Cake/i, url: "https://images.unsplash.com/photo-1578985545062-69928b1ea383?w=800" },
];

const fixData = async () => {
  try {
    await connectDB();
    console.log('--- Scanning and Correcting Database ---');
    
    const totalFoods = await Food.countDocuments();
    const batchSize = 1000;
    let fCount = 0;
    
    for (let skip = 0; skip < totalFoods; skip += batchSize) {
      const foods = await Food.find().skip(skip).limit(batchSize);
      
      const bulkOps = foods.map(food => {
        let updateData = {};
        const lowerName = food.name.toLowerCase();

        // 1. Dietary Correction
        let determinedType = food.foodType; // keep existing by default
        
        // Priority 1: Check Non-Veg
        if (nonVegKeywords.some(kw => lowerName.includes(kw))) {
          determinedType = 'nonveg';
        }
        // Priority 2: Check Egg
        else if (eggKeywords.some(kw => lowerName.includes(kw))) {
          determinedType = 'egg';
        }
        // Priority 3: Check Veg
        else if (vegKeywords.some(kw => lowerName.includes(kw))) {
          determinedType = 'veg';
        }

        if (determinedType !== food.foodType) {
          updateData.foodType = determinedType;
          
          // Fix logic around Jain and Vegan based on type correction
          if (determinedType !== 'veg') {
            updateData.isJain = false;
            updateData.isVegan = false;
          }
        }

        // 2. Image Correction
        for (const spec of specificFoods) {
          if (spec.pattern.test(food.name)) {
            // Only update if it's currently using a generic unsplash that isn't the specific one
            // We'll just overwrite it to be safe to ensure all foods get the best image
            updateData.image = spec.url;
            updateData.thumbnail = spec.url.replace('w=800', 'w=200');
            break;
          }
        }

        // Only return an operation if there's something to update
        if (Object.keys(updateData).length > 0) {
          return {
            updateOne: {
              filter: { _id: food._id },
              update: { $set: updateData }
            }
          };
        } else {
          return null; // No changes needed for this food
        }
      }).filter(op => op !== null);

      if (bulkOps.length > 0) {
        await Food.bulkWrite(bulkOps);
      }
      fCount += foods.length;
      console.log(`Processed ${fCount}/${totalFoods} foods... (Updated ${bulkOps.length} in this batch)`);
    }

    console.log('\x1b[32m✅ Successfully fixed all dietary classifications and missing images!\x1b[0m');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixData();
