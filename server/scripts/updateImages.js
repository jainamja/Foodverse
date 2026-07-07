const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');

// Connect to MongoDB
const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

// --- RESTAURANT DICTIONARY ---
const restaurantBrands = {
  "Domino's": {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Dominos_pizza_logo.svg/512px-Dominos_pizza_logo.svg.png",
    image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=800", // Pizza shop
    coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600"
  },
  "Pizza Hut": {
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d2/Pizza_Hut_logo.svg/512px-Pizza_Hut_logo.svg.png",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800",
    coverImage: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=1600"
  },
  "McDonald's": {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/512px-McDonald%27s_Golden_Arches.svg.png",
    image: "https://images.unsplash.com/photo-1552895638-f7fe08d2f7d5?w=800",
    coverImage: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?w=1600"
  },
  "Burger King": {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Burger_King_logo_%281999%29.svg/512px-Burger_King_logo_%281999%29.svg.png",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800",
    coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600"
  },
  "Subway": {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Subway_2016_logo.svg/512px-Subway_2016_logo.svg.png",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=800",
    coverImage: "https://images.unsplash.com/photo-1616671285412-402cb7fa1878?w=1600"
  },
  "KFC": {
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/KFC_logo.svg/512px-KFC_logo.svg.png",
    image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800",
    coverImage: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=1600"
  },
  "Starbucks": {
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/512px-Starbucks_Corporation_Logo_2011.svg.png",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800",
    coverImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600"
  },
  "Taco Bell": {
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b3/Taco_Bell_2016.svg/512px-Taco_Bell_2016.svg.png",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
    coverImage: "https://images.unsplash.com/photo-1618042186832-72ee97d81cc6?w=1600"
  },
  "La Pino'z Pizza": {
    logo: "https://lapinozpizza.in/assets/wbsite/img/lapinoz-logo.png",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800",
    coverImage: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1600"
  },
  "Haldiram's": {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Haldiram_logo.svg/512px-Haldiram_logo.svg.png",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800",
    coverImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1600"
  },
  "Barbeque Nation": {
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/ef/Barbeque_Nation_Logo.svg/512px-Barbeque_Nation_Logo.svg.png",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800",
    coverImage: "https://images.unsplash.com/photo-1544025162-8360d80c3c86?w=1600"
  }
};

const restaurantFallbacks = [
  { image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800", cover: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600" },
  { image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800", cover: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1600" },
  { image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800", cover: "https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?w=1600" },
  { image: "https://images.unsplash.com/photo-1414235077428-338988a2e8c0?w=800", cover: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1600" },
  { image: "https://images.unsplash.com/photo-1466978913421-bac2e592285a?w=800", cover: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1600" },
  { image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800", cover: "https://images.unsplash.com/photo-1554679665-f5537f187268?w=1600" },
  { image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800", cover: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600" }
];

// --- FOOD DICTIONARY ---
// Maps a regex pattern in the food name to a specific image
const specificFoods = [
  { pattern: /Margherita Pizza/i, url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800" },
  { pattern: /Pepperoni Pizza/i, url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800" },
  { pattern: /Butter Chicken/i, url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800" },
  { pattern: /Paneer Butter Masala/i, url: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800" },
  { pattern: /Chicken Biryani/i, url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800" },
  { pattern: /Veg Biryani/i, url: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800" },
  { pattern: /Masala Dosa/i, url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800" },
  { pattern: /Idli/i, url: "https://images.unsplash.com/photo-1589301773809-54da9d4e511b?w=800" },
  { pattern: /Sambar/i, url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800" },
  { pattern: /Momo/i, url: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=800" },
  { pattern: /Sushi/i, url: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800" },
  { pattern: /Cheeseburger/i, url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
  { pattern: /Veg Burger/i, url: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800" },
  { pattern: /Pasta Alfredo/i, url: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800" },
  { pattern: /Ramen/i, url: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800" },
  { pattern: /Ice Cream/i, url: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800" },
  { pattern: /Dhokla/i, url: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800" }, // Using generic indian for dhokla if not found
  { pattern: /Tacos/i, url: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800" },
  { pattern: /Salad/i, url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800" },
  { pattern: /Noodle/i, url: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800" },
  { pattern: /Dal/i, url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800" }
];

const foodFallbacks = {
  Pizza: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800", "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=800", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"],
  Burger: ["https://images.unsplash.com/photo-1550547660-d9450f859349?w=800", "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800", "https://images.unsplash.com/photo-1586816001966-79b736744398?w=800"],
  Chicken: ["https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?w=800", "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800"],
  Biryani: ["https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800"],
  Curry: ["https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800", "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800"],
  Indian: ["https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800", "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800"],
  Desserts: ["https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800", "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800", "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"],
  Drinks: ["https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800", "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800"],
  Default: ["https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800", "https://images.unsplash.com/photo-1543353071-873f17a7a088?w=800", "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800"]
};

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

const updateImages = async () => {
  try {
    await connectDB();

    console.log('--- Updating Restaurants ---');
    const restaurants = await Restaurant.find();
    let rCount = 0;

    const restaurantBulkOps = restaurants.map(r => {
      let updateData = {};

      // Check if it's a known brand
      let isBrand = false;
      for (const [brandName, brandImages] of Object.entries(restaurantBrands)) {
        if (r.name.includes(brandName)) {
          updateData.logo = brandImages.logo;
          updateData.image = brandImages.image;
          updateData.coverImage = brandImages.coverImage;
          isBrand = true;
          break;
        }
      }

      // If not a brand, give it a realistic fallback
      if (!isBrand) {
        const fb = getRandom(restaurantFallbacks);
        updateData.image = fb.image;
        updateData.coverImage = fb.cover;
        // Generate a fun placeholder logo for local restaurants
        updateData.logo = `https://ui-avatars.com/api/?name=${encodeURIComponent(r.name)}&background=22d3ee&color=fff&size=256`;
      }

      return {
        updateOne: {
          filter: { _id: r._id },
          update: { $set: updateData }
        }
      };
    });

    if (restaurantBulkOps.length > 0) {
      await Restaurant.bulkWrite(restaurantBulkOps);
    }
    console.log(`✅ Updated ${restaurantBulkOps.length} restaurants using bulk operations.`);

    console.log('--- Updating Foods ---');
    // To prevent memory issues, we'll process foods in batches using cursor or limit/skip
    const totalFoods = await Food.countDocuments();
    let fCount = 0;
    const batchSize = 1000;
    
    for (let skip = 0; skip < totalFoods; skip += batchSize) {
      const foods = await Food.find().skip(skip).limit(batchSize);
      
      const bulkOps = foods.map(food => {
        let imageUrl = null;

        // 1. Check exact regex match for specific foods
        for (const spec of specificFoods) {
          if (spec.pattern.test(food.name)) {
            imageUrl = spec.url;
            break;
          }
        }

        // 2. If no exact match, fallback based on category or country
        if (!imageUrl) {
          if (food.category === 'Pizza') imageUrl = getRandom(foodFallbacks.Pizza);
          else if (food.category === 'Burger' || food.category === 'Fast Food') imageUrl = getRandom(foodFallbacks.Burger);
          else if (food.category === 'Chicken') imageUrl = getRandom(foodFallbacks.Chicken);
          else if (food.category === 'Biryani') imageUrl = getRandom(foodFallbacks.Biryani);
          else if (food.category === 'Curry') imageUrl = getRandom(foodFallbacks.Curry);
          else if (food.category === 'Desserts') imageUrl = getRandom(foodFallbacks.Desserts);
          else if (food.category === 'Beverages' || food.category === 'Drinks') imageUrl = getRandom(foodFallbacks.Drinks);
          else if (food.countryOfOrigin === 'India') imageUrl = getRandom(foodFallbacks.Indian);
          else imageUrl = getRandom(foodFallbacks.Default);
        }

        return {
          updateOne: {
            filter: { _id: food._id },
            update: { 
              $set: { 
                image: imageUrl,
                thumbnail: imageUrl.replace('w=800', 'w=200') // Create a lower res thumbnail version from unsplash API
              } 
            }
          }
        };
      });

      if (bulkOps.length > 0) {
        await Food.bulkWrite(bulkOps);
        fCount += bulkOps.length;
        console.log(`Updated ${fCount}/${totalFoods} foods...`);
      }
    }

    console.log('\x1b[32m✅ Successfully replaced all images in the database!\x1b[0m');
    process.exit(0);

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

updateImages();
