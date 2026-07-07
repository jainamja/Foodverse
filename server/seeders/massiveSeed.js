const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Import models
const User = require('../models/User');
const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const Review = require('../models/Review');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Favorite = require('../models/Favorite');

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

// ===================== DATA DICTIONARIES =====================

const foodImages = {
  Pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
  Burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
  Pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
  Biryani: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
  Curry: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
  Dessert: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800",
  Sushi: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
  Tacos: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
  Salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
  Noodles: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",
  Default: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
  Drink: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800"
};

const getFoodImage = (name, category) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes('pizza')) return foodImages.Pizza;
  if (lowerName.includes('burger')) return foodImages.Burger;
  if (lowerName.includes('pasta')) return foodImages.Pasta;
  if (lowerName.includes('biryani')) return foodImages.Biryani;
  if (lowerName.includes('curry') || lowerName.includes('masala')) return foodImages.Curry;
  if (lowerName.includes('sushi') || lowerName.includes('roll')) return foodImages.Sushi;
  if (lowerName.includes('taco') || lowerName.includes('burrito')) return foodImages.Tacos;
  if (lowerName.includes('noodle') || lowerName.includes('chowmein') || lowerName.includes('ramen')) return foodImages.Noodles;
  if (lowerName.includes('salad')) return foodImages.Salad;
  if (lowerName.includes('cake') || lowerName.includes('ice cream') || lowerName.includes('sweet') || category === 'Desserts') return foodImages.Dessert;
  if (category === 'Beverages' || category === 'Drinks') return foodImages.Drink;
  return foodImages.Default;
};

// --- INDIAN REGIONS ---
const indianDishes = {
  Gujarat: [
    { name: 'Dhokla', category: 'Snacks', isVeg: true, spice: 'Mild', cal: 150 },
    { name: 'Khaman', category: 'Snacks', isVeg: true, spice: 'Mild', cal: 160 },
    { name: 'Khandvi', category: 'Snacks', isVeg: true, spice: 'Mild', cal: 180 },
    { name: 'Thepla', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 120 },
    { name: 'Undhiyu', category: 'Curry', isVeg: true, spice: 'Medium', cal: 350 },
    { name: 'Fafda', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 200 },
    { name: 'Jalebi', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 300 },
    { name: 'Sev Usal', category: 'Street Food', isVeg: true, spice: 'Spicy', cal: 400 },
    { name: 'Dal Dhokli', category: 'Main Course', isVeg: true, spice: 'Medium', cal: 250 },
    { name: 'Khichu', category: 'Snacks', isVeg: true, spice: 'Spicy', cal: 150 },
    { name: 'Handvo', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 220 },
    { name: 'Patra', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 170 },
    { name: 'Bhakri', category: 'Breads', isVeg: true, spice: 'Mild', cal: 140 },
    { name: 'Khichdi', category: 'Rice', isVeg: true, spice: 'Mild', cal: 200 },
    { name: 'Shrikhand', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 250 },
    { name: 'Basundi', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 280 }
  ],
  Punjab: [
    { name: 'Butter Chicken', category: 'Chicken', isVeg: false, spice: 'Medium', cal: 500 },
    { name: 'Dal Makhani', category: 'Curry', isVeg: true, spice: 'Medium', cal: 350 },
    { name: 'Sarson Ka Saag', category: 'Curry', isVeg: true, spice: 'Mild', cal: 200 },
    { name: 'Makki Di Roti', category: 'Breads', isVeg: true, spice: 'Mild', cal: 150 },
    { name: 'Amritsari Kulcha', category: 'Breads', isVeg: true, spice: 'Medium', cal: 300 },
    { name: 'Chole Bhature', category: 'Main Course', isVeg: true, spice: 'Spicy', cal: 600 },
    { name: 'Lassi', category: 'Beverages', isVeg: true, spice: 'Mild', cal: 250 },
    { name: 'Paneer Tikka', category: 'Starters', isVeg: true, spice: 'Medium', cal: 300 },
    { name: 'Tandoori Chicken', category: 'Chicken', isVeg: false, spice: 'Spicy', cal: 400 },
    { name: 'Rajma Chawal', category: 'Rice', isVeg: true, spice: 'Medium', cal: 450 }
  ],
  Rajasthan: [
    { name: 'Dal Baati Churma', category: 'Main Course', isVeg: true, spice: 'Medium', cal: 550 },
    { name: 'Gatte Ki Sabzi', category: 'Curry', isVeg: true, spice: 'Spicy', cal: 300 },
    { name: 'Ker Sangri', category: 'Curry', isVeg: true, spice: 'Spicy', cal: 250 },
    { name: 'Laal Maas', category: 'Curry', isVeg: false, spice: 'Extra Spicy', cal: 450 },
    { name: 'Mawa Kachori', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 400 },
    { name: 'Mirchi Vada', category: 'Street Food', isVeg: true, spice: 'Extra Spicy', cal: 350 }
  ],
  Maharashtra: [
    { name: 'Misal Pav', category: 'Street Food', isVeg: true, spice: 'Extra Spicy', cal: 450 },
    { name: 'Vada Pav', category: 'Street Food', isVeg: true, spice: 'Spicy', cal: 300 },
    { name: 'Pav Bhaji', category: 'Street Food', isVeg: true, spice: 'Medium', cal: 400 },
    { name: 'Poha', category: 'Breakfast', isVeg: true, spice: 'Mild', cal: 200 },
    { name: 'Sabudana Khichdi', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 250 },
    { name: 'Thalipeeth', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 200 },
    { name: 'Puran Poli', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 350 },
    { name: 'Modak', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 150 }
  ],
  'South India': [
    { name: 'Idli', category: 'Breakfast', isVeg: true, spice: 'Mild', cal: 150 },
    { name: 'Dosa', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 200 },
    { name: 'Masala Dosa', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 300 },
    { name: 'Paper Dosa', category: 'Breakfast', isVeg: true, spice: 'Mild', cal: 250 },
    { name: 'Rava Dosa', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 300 },
    { name: 'Uttapam', category: 'Breakfast', isVeg: true, spice: 'Medium', cal: 250 },
    { name: 'Vada', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 250 },
    { name: 'Pongal', category: 'Breakfast', isVeg: true, spice: 'Mild', cal: 350 },
    { name: 'Sambar', category: 'Soups', isVeg: true, spice: 'Medium', cal: 150 },
    { name: 'Rasam', category: 'Soups', isVeg: true, spice: 'Spicy', cal: 100 },
    { name: 'Appam', category: 'Breads', isVeg: true, spice: 'Mild', cal: 150 },
    { name: 'Puttu', category: 'Breakfast', isVeg: true, spice: 'Mild', cal: 200 },
    { name: 'Hyderabadi Biryani', category: 'Biryani', isVeg: false, spice: 'Spicy', cal: 550 },
    { name: 'Chettinad Chicken', category: 'Chicken', isVeg: false, spice: 'Extra Spicy', cal: 400 },
    { name: 'Fish Curry', category: 'Seafood', isVeg: false, spice: 'Spicy', cal: 350 }
  ]
};

// --- GLOBAL REGIONS ---
const globalDishes = {
  Italy: [
    { name: 'Margherita Pizza', category: 'Pizza', isVeg: true, spice: 'Mild', cal: 300 },
    { name: 'Pepperoni Pizza', category: 'Pizza', isVeg: false, spice: 'Medium', cal: 400 },
    { name: 'Lasagna', category: 'Pasta', isVeg: false, spice: 'Medium', cal: 500 },
    { name: 'Fettuccine Alfredo', category: 'Pasta', isVeg: true, spice: 'Mild', cal: 600 },
    { name: 'Tiramisu', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 350 },
    { name: 'Risotto', category: 'Rice', isVeg: true, spice: 'Mild', cal: 400 },
    { name: 'Bruschetta', category: 'Starters', isVeg: true, spice: 'Medium', cal: 150 },
    { name: 'Ravioli', category: 'Pasta', isVeg: true, spice: 'Mild', cal: 350 }
  ],
  China: [
    { name: 'Kung Pao Chicken', category: 'Chicken', isVeg: false, spice: 'Spicy', cal: 450 },
    { name: 'Sweet and Sour Pork', category: 'Main Course', isVeg: false, spice: 'Mild', cal: 500 },
    { name: 'Peking Duck', category: 'Main Course', isVeg: false, spice: 'Medium', cal: 600 },
    { name: 'Dim Sum', category: 'Snacks', isVeg: false, spice: 'Medium', cal: 200 },
    { name: 'Fried Rice', category: 'Rice', isVeg: true, spice: 'Medium', cal: 350 },
    { name: 'Chow Mein', category: 'Noodles', isVeg: true, spice: 'Medium', cal: 400 },
    { name: 'Spring Rolls', category: 'Starters', isVeg: true, spice: 'Medium', cal: 250 },
    { name: 'Hot and Sour Soup', category: 'Soups', isVeg: true, spice: 'Spicy', cal: 150 }
  ],
  Mexico: [
    { name: 'Tacos Al Pastor', category: 'Tacos', isVeg: false, spice: 'Spicy', cal: 350 },
    { name: 'Burrito', category: 'Burritos', isVeg: false, spice: 'Medium', cal: 600 },
    { name: 'Enchiladas', category: 'Main Course', isVeg: false, spice: 'Medium', cal: 450 },
    { name: 'Guacamole & Chips', category: 'Snacks', isVeg: true, spice: 'Mild', cal: 300 },
    { name: 'Quesadilla', category: 'Snacks', isVeg: true, spice: 'Medium', cal: 400 },
    { name: 'Fajitas', category: 'Main Course', isVeg: false, spice: 'Spicy', cal: 500 },
    { name: 'Churros', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 350 }
  ],
  Japan: [
    { name: 'Sushi Roll', category: 'Sushi', isVeg: false, spice: 'Mild', cal: 250 },
    { name: 'Sashimi', category: 'Sushi', isVeg: false, spice: 'Mild', cal: 150 },
    { name: 'Ramen', category: 'Noodles', isVeg: false, spice: 'Medium', cal: 500 },
    { name: 'Tempura', category: 'Starters', isVeg: false, spice: 'Medium', cal: 300 },
    { name: 'Udon', category: 'Noodles', isVeg: false, spice: 'Mild', cal: 400 },
    { name: 'Yakitori', category: 'Snacks', isVeg: false, spice: 'Medium', cal: 200 },
    { name: 'Miso Soup', category: 'Soups', isVeg: true, spice: 'Mild', cal: 80 }
  ],
  USA: [
    { name: 'Cheeseburger', category: 'Burger', isVeg: false, spice: 'Medium', cal: 600 },
    { name: 'Hot Dog', category: 'Fast Food', isVeg: false, spice: 'Mild', cal: 350 },
    { name: 'BBQ Ribs', category: 'BBQ', isVeg: false, spice: 'Medium', cal: 800 },
    { name: 'Mac and Cheese', category: 'Pasta', isVeg: true, spice: 'Mild', cal: 500 },
    { name: 'Apple Pie', category: 'Desserts', isVeg: true, spice: 'Mild', cal: 400 },
    { name: 'Fried Chicken', category: 'Chicken', isVeg: false, spice: 'Medium', cal: 700 }
  ]
};

// We will expand these dynamically to reach 20k foods by adding variations
const variations = ['Spicy', 'Extra Cheese', 'Jumbo', 'Family Size', 'Special', 'Supreme', 'Classic', 'Double', 'Vegan', 'Gluten-Free'];

const restaurantChains = [
  "Domino's", "Pizza Hut", "McDonald's", "Burger King", "Subway", "KFC", "Starbucks", 
  "Taco Bell", "La Pino'z Pizza", "Haldiram's", "Barbeque Nation", "Bikanervala", 
  "Wow! Momo", "Faasos", "Behrouz Biryani", "The Belgian Waffle Co.", "Natural Ice Cream", 
  "Baskin Robbins", "Cafe Coffee Day", "Tim Hortons"
];

const cuisinesList = [
  'Indian', 'Chinese', 'Italian', 'Mexican', 'American', 'Thai', 'Japanese', 'Korean', 
  'Vietnamese', 'Mediterranean', 'Middle Eastern', 'French', 'Greek', 'Turkish', 'Spanish', 
  'African', 'Brazilian', 'Fusion', 'Street Food', 'Fast Food', 'Desserts', 'Healthy', 'Vegan'
];

const cities = [
  { city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
  { city: 'Delhi', state: 'Delhi', lat: 28.7041, lng: 77.1025 },
  { city: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
  { city: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
  { city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
  { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
  { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
  { city: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311 },
  { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
  { city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
  { city: 'New York', state: 'NY', lat: 40.7128, lng: -74.0060 },
  { city: 'London', state: 'England', lat: 51.5074, lng: -0.1278 }
];

// Helper to get random item
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomCoordinates = (baseLat, baseLng, offset = 0.05) => {
  const rLat = baseLat + (Math.random() * offset * 2 - offset);
  const rLng = baseLng + (Math.random() * offset * 2 - offset);
  return [rLng, rLat]; // GeoJSON requires [lng, lat]
};

const generateMassiveData = async () => {
  try {
    await connectDB();
    
    console.log('Wiping existing data...');
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Food.deleteMany();
    await Review.deleteMany();
    
    // Create Owner User
    const owner = await User.create({
      name: 'Global Admin',
      email: 'admin@foodverse.com',
      password: await bcrypt.hash('password123', 10),
      role: 'owner',
      avatar: 'https://ui-avatars.com/api/?name=Global+Admin'
    });

    console.log('Generating 1,000 Restaurants...');
    const restaurantsBatch = [];
    
    for (let i = 0; i < 1000; i++) {
      const isChain = Math.random() > 0.5;
      const rName = isChain ? getRandom(restaurantChains) : `The ${getRandom(['Spicy', 'Golden', 'Royal', 'Tasty', 'Fresh'])} ${getRandom(['Spoon', 'Bite', 'Leaf', 'Bowl', 'Plate'])}`;
      const cityData = getRandom(cities);
      
      const cuisines = [];
      cuisines.push(getRandom(cuisinesList));
      if (Math.random() > 0.5) cuisines.push(getRandom(cuisinesList));

      restaurantsBatch.push({
        name: rName + (isChain ? ` - ${cityData.city}` : ''),
        description: `Welcome to ${rName}, serving the best food in ${cityData.city}.`,
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
        cuisine: cuisines,
        address: {
          street: `${getRandomInt(1, 999)} Main St`,
          city: cityData.city,
          state: cityData.state,
          zipCode: `${getRandomInt(10000, 99999)}`
        },
        location: {
          type: 'Point',
          coordinates: getRandomCoordinates(cityData.lat, cityData.lng)
        },
        phone: `+91 ${getRandomInt(9000000000, 9999999999)}`,
        rating: (Math.random() * (5 - 3) + 3).toFixed(1), // 3.0 to 5.0
        numReviews: getRandomInt(10, 500),
        deliveryTime: `${getRandomInt(15, 60)} min`,
        deliveryFee: getRandom([0, 29, 39, 49, 99]),
        minOrder: getRandom([99, 149, 199, 299]),
        isActive: true,
        isFeatured: Math.random() > 0.9,
        owner: owner._id,
        categories: cuisines
      });
    }

    const insertedRestaurants = await Restaurant.insertMany(restaurantsBatch);
    console.log(`✅ ${insertedRestaurants.length} Restaurants created.`);

    // Pool all possible dishes
    const allDishes = [];
    Object.entries(indianDishes).forEach(([region, dishes]) => {
      dishes.forEach(d => allDishes.push({ ...d, countryOfOrigin: 'India', stateRegion: region }));
    });
    Object.entries(globalDishes).forEach(([country, dishes]) => {
      dishes.forEach(d => allDishes.push({ ...d, countryOfOrigin: country, stateRegion: '' }));
    });

    console.log('Generating 20,000 Foods in batches...');
    
    // We will insert foods in batches of 2000
    const BATCH_SIZE = 2000;
    const TOTAL_FOODS = 20000;
    let foodsBatch = [];
    let insertedFoodsCount = 0;

    for (let i = 0; i < TOTAL_FOODS; i++) {
      // Pick a random restaurant
      const restaurant = getRandom(insertedRestaurants);
      
      // Pick a random base dish
      const baseDish = getRandom(allDishes);
      
      // Add a variation 30% of the time to make names unique
      const hasVariation = Math.random() > 0.7;
      const variationStr = hasVariation ? ` ${getRandom(variations)}` : '';
      const finalName = baseDish.name + variationStr;

      foodsBatch.push({
        name: finalName,
        description: `Authentic ${baseDish.name} from ${baseDish.countryOfOrigin}. Delicious and freshly prepared.`,
        price: getRandomInt(99, 899),
        category: baseDish.category,
        restaurant: restaurant._id,
        image: getFoodImage(finalName, baseDish.category),
        rating: (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
        numReviews: getRandomInt(0, 100),
        isVeg: baseDish.isVeg,
        isAvailable: true,
        isFeatured: Math.random() > 0.9,
        isPopular: Math.random() > 0.8,
        countryOfOrigin: baseDish.countryOfOrigin,
        stateRegion: baseDish.stateRegion,
        spiceLevel: baseDish.spice,
        calories: baseDish.cal + (hasVariation ? getRandomInt(50, 200) : 0),
        popularityScore: getRandomInt(10, 100)
      });

      // Insert batch when full
      if (foodsBatch.length === BATCH_SIZE) {
        await Food.insertMany(foodsBatch);
        insertedFoodsCount += foodsBatch.length;
        console.log(`Inserted ${insertedFoodsCount}/${TOTAL_FOODS} foods...`);
        foodsBatch = [];
      }
    }

    // Insert any remaining foods
    if (foodsBatch.length > 0) {
      await Food.insertMany(foodsBatch);
      insertedFoodsCount += foodsBatch.length;
      console.log(`Inserted ${insertedFoodsCount}/${TOTAL_FOODS} foods...`);
    }

    console.log('\n\x1b[32m✅ Massive Database Seed Complete!\x1b[0m');
    console.log(`Total Restaurants: ${insertedRestaurants.length}`);
    console.log(`Total Foods: ${insertedFoodsCount}`);
    
    process.exit();

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

generateMassiveData();
