const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Restaurant = require('../models/Restaurant');
const Food = require('../models/Food');
const User = require('../models/User');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli', 'Lakshadweep', 'Delhi', 'Puducherry'
];

const globalCountries = [
  'USA', 'Italy', 'China', 'Japan', 'Mexico', 'France', 'Thailand', 'Spain',
  'Lebanon', 'Turkey', 'Greece', 'Vietnam', 'South Korea', 'Brazil', 'Argentina',
  'Germany', 'UK', 'Morocco', 'Egypt', 'South Africa', 'Australia', 'Peru'
];

const cuisines = [
  'North Indian', 'South Indian', 'Punjabi', 'Gujarati', 'Maharashtrian',
  'Bengali', 'Rajasthani', 'Mughlai', 'Awadhi', 'Hyderabadi', 'Chettinad',
  'Italian', 'Chinese', 'American', 'Mexican', 'Japanese', 'Thai', 'Lebanese'
];

const restaurantPrefixes = ['The', 'Authentic', 'Royal', 'Grand', 'Spicy', 'Urban', 'Local', 'Global', 'Fresh', 'Healthy', 'Premium', 'Street', 'Golden', 'Silver'];
const restaurantCore = ['Kitchen', 'Diner', 'Bistro', 'Cafe', 'Restaurant', 'Eatery', 'Grill', 'Tandoor', 'Wok', 'Oven', 'Bakehouse', 'Dhaba', 'House', 'Lounge'];
const restaurantBrands = ["Domino's", "Pizza Hut", "McDonald's", "KFC", "Burger King", "Subway", "Starbucks", "Haldiram's", "Barbeque Nation", "Wow! Momo", "Behrouz Biryani"];

const baseDishes = {
  'North Indian': ['Butter Chicken', 'Dal Makhani', 'Paneer Tikka', 'Chole Bhature', 'Naan', 'Palak Paneer', 'Malai Kofta', 'Aloo Gobi', 'Rajma Chawal', 'Chicken Curry'],
  'South Indian': ['Masala Dosa', 'Idli Sambar', 'Medu Vada', 'Uttapam', 'Lemon Rice', 'Chicken Chettinad', 'Appam', 'Upma', 'Pongal', 'Bisi Bele Bath'],
  'Gujarati': ['Dhokla', 'Thepla', 'Undhiyu', 'Khandvi', 'Fafda', 'Jalebi', 'Handvo', 'Mohanthal', 'Dal Dhokli', 'Basundi'],
  'Maharashtrian': ['Vada Pav', 'Misal Pav', 'Puran Poli', 'Pav Bhaji', 'Kanda Poha', 'Sabudana Khichdi', 'Zunka Bhakar', 'Modak', 'Shrikhand', 'Kolhapuri Chicken'],
  'Bengali': ['Rosogolla', 'Macher Jhol', 'Sandesh', 'Mishti Doi', 'Luchi', 'Kosha Mangsho', 'Shorshe Ilish', 'Cholar Dal', 'Aloo Posto', 'Chomchom'],
  'Punjabi': ['Amritsari Kulcha', 'Sarson Ka Saag', 'Makki Ki Roti', 'Lassi', 'Tandoori Chicken', 'Pinni', 'Chole', 'Kadai Paneer', 'Fish Tikka', 'Mutton Rogan Josh'],
  'Mughlai': ['Biryani', 'Nihari', 'Korma', 'Kebabs', 'Haleem', 'Shahi Tukda', 'Sheermal', 'Mutton Stew', 'Chicken Tikka Masala', 'Pasanda'],
  'Italian': ['Margherita Pizza', 'Pasta Alfredo', 'Lasagna', 'Ravioli', 'Risotto', 'Tiramisu', 'Gelato', 'Bruschetta', 'Focaccia', 'Minestrone'],
  'Chinese': ['Hakka Noodles', 'Manchurian', 'Dim Sum', 'Spring Rolls', 'Fried Rice', 'Kung Pao Chicken', 'Sweet and Sour Pork', 'Hot and Sour Soup', 'Peking Duck', 'Bao'],
  'American': ['Cheeseburger', 'Hot Dog', 'BBQ Ribs', 'Mac and Cheese', 'Fried Chicken', 'Apple Pie', 'Brownie', 'Pancakes', 'Waffles', 'Steak'],
  'Mexican': ['Tacos', 'Burritos', 'Enchiladas', 'Quesadillas', 'Guacamole', 'Nachos', 'Churros', 'Fajitas', 'Tamales', 'Salsa'],
  'Japanese': ['Sushi', 'Ramen', 'Tempura', 'Udon', 'Sashimi', 'Miso Soup', 'Matcha Ice Cream', 'Teriyaki Chicken', 'Takoyaki', 'Tonkatsu'],
  'Thai': ['Pad Thai', 'Tom Yum Soup', 'Green Curry', 'Red Curry', 'Som Tum', 'Mango Sticky Rice', 'Massaman Curry', 'Spring Rolls', 'Thai Iced Tea', 'Chicken Satay'],
  'Lebanese': ['Hummus', 'Falafel', 'Shawarma', 'Baba Ganoush', 'Tabbouleh', 'Pita Bread', 'Baklava', 'Fattoush', 'Kebab', 'Labneh']
};

const foodTypes = ['veg', 'veg', 'veg', 'egg', 'nonveg', 'nonveg']; // Weighted
const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomPrice = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const seedUltraMassiveDB = async () => {
  try {
    await connectDB();

    console.log('Fetching admin user...');
    let adminUser = await User.findOne({ email: 'admin@foodverse.com' });
    if (!adminUser) {
      console.log('No admin user found. Creating a default admin user...');
      adminUser = await User.create({
        name: 'Admin',
        email: 'admin@foodverse.com',
        password: 'password123',
        role: 'admin'
      });
    } else {
      console.log('Found existing admin user.');
    }
    const adminId = adminUser._id;

    console.log('🗑️ Wiping existing collections (This may take a moment)...');
    await Restaurant.deleteMany({});
    await Food.deleteMany({});
    console.log('✅ Collections wiped.');

    // 1. Generate 5,000 Restaurants
    const TOTAL_RESTAURANTS = 5000;
    const TOTAL_FOODS = 50000;
    console.log(`🏭 Generating ${TOTAL_RESTAURANTS} Restaurants...`);
    
    let restaurantsToInsert = [];
    for (let i = 0; i < TOTAL_RESTAURANTS; i++) {
      let name;
      if (i < 200) { // First 200 are major brands
        name = randomElement(restaurantBrands) + ` - ${randomElement(indianStates)} Branch`;
      } else {
        name = `${randomElement(restaurantPrefixes)} ${randomElement(cuisines)} ${randomElement(restaurantCore)}`;
        // Fallback if undefined
        if (name.includes('undefined')) name = `${randomElement(restaurantPrefixes)} Food ${randomElement(restaurantCore)}`;
      }

      const isVegOnly = Math.random() > 0.7; // 30% pure veg
      
      restaurantsToInsert.push({
        name,
        description: `Experience the best of authentic flavors at ${name}. Bringing you quality and taste directly to your door.`,
        cuisine: [randomElement(cuisines), randomElement(cuisines)],
        address: {
          street: `${randomPrice(1, 999)} Main Street`,
          city: randomElement(indianStates),
          state: 'India'
        },
        rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
        numReviews: randomPrice(10, 5000),
        deliveryTime: `${randomPrice(15, 60)} min`,
        deliveryFee: randomPrice(0, 100),
        minOrder: randomPrice(99, 499),
        isActive: true,
        isFeatured: Math.random() > 0.9, // 10% featured
        owner: adminId,
        foodType: isVegOnly ? 'veg' : 'both',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800'
      });
    }

    const insertedRestaurants = await Restaurant.insertMany(restaurantsToInsert);
    console.log(`✅ Inserted ${insertedRestaurants.length} Restaurants.`);

    // 2. Generate 50,000 Foods
    console.log(`🍔 Generating ${TOTAL_FOODS} Foods in batches...`);
    
    const BATCH_SIZE = 5000; // Insert in batches to prevent RAM crash
    
    for (let batch = 0; batch < TOTAL_FOODS; batch += BATCH_SIZE) {
      let foodsToInsert = [];
      
      for (let i = 0; i < BATCH_SIZE; i++) {
        const rest = randomElement(insertedRestaurants);
        const cuisine = randomElement(rest.cuisine) || 'North Indian';
        
        let dishList = baseDishes[cuisine] || baseDishes['North Indian'];
        let baseDish = randomElement(dishList);
        
        // Add variations to generate 50k unique names
        const prefixes = ['Special', 'Classic', 'Spicy', 'Premium', 'Homestyle', 'Authentic', 'Double', 'Extra', 'Chef\'s Special'];
        const name = Math.random() > 0.5 ? `${randomElement(prefixes)} ${baseDish}` : baseDish;

        let type = randomElement(foodTypes);
        if (rest.foodType === 'veg') type = 'veg'; // Pure veg restaurant can only have veg foods

        let isJain = false;
        let isVegan = false;
        if (type === 'veg') {
          isJain = Math.random() > 0.8;
          isVegan = Math.random() > 0.7;
        }

        const price = randomPrice(99, 999);

        foodsToInsert.push({
          name,
          localName: baseDish,
          description: `A delicious serving of ${name} prepared with authentic ingredients and traditional spices.`,
          price,
          originalPrice: price + randomPrice(20, 100),
          category: baseDish.includes('Pizza') ? 'Pizza' : baseDish.includes('Burger') ? 'Burger' : cuisine,
          restaurant: rest._id,
          rating: (Math.random() * 2 + 3).toFixed(1),
          numReviews: randomPrice(5, 1000),
          foodType: type,
          isJain,
          isVegan,
          isMillet: Math.random() > 0.95,
          isAvailable: true,
          isFeatured: Math.random() > 0.9,
          isPopular: Math.random() > 0.8,
          preparationTime: `${randomPrice(10, 45)} min`,
          countryOfOrigin: 'India', // Mostly India, can be expanded
          stateRegion: rest.address.city,
          spiceLevel: randomElement(['None', 'Mild', 'Medium', 'Spicy', 'Extra Spicy']),
          image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800' // Will be updated by updateImages.js
        });
      }

      await Food.insertMany(foodsToInsert);
      console.log(`✅ Inserted Batch: ${batch + BATCH_SIZE} / ${TOTAL_FOODS} Foods.`);
    }

    console.log('\x1b[32m🎉 Ultra Massive Database Seed Completed Successfully!\x1b[0m');
    console.log('Next Step: Run `node scripts/updateImages.js` to assign realistic images to all 50,000 items.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedUltraMassiveDB();
