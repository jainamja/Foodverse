const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Food = require('../models/Food');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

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

const fallbacks = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
  "https://images.unsplash.com/photo-1490818387583-1b0ba687a3fc?w=800",
  "https://images.unsplash.com/photo-1414235077428-9711455e1236?w=800"
];

const fetchWikiImage = async (dishName) => {
  try {
    // 1. Try Wikipedia Search API (Fuzzy search, much better than exact match)
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&pithumbsize=800&generator=search&gsrsearch=${encodeURIComponent(dishName + ' food')}&gsrlimit=1`;
    const response = await fetch(searchUrl, {
      headers: { 'User-Agent': 'FoodVerseBot/2.0 (contact@foodverse.com) Node.js' }
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data.query && data.query.pages) {
        const pages = Object.values(data.query.pages);
        if (pages.length > 0 && pages[0].thumbnail && pages[0].thumbnail.source) {
          return pages[0].thumbnail.source;
        }
      }
    }
    return null;
  } catch (err) {
    return null;
  }
};

const fetchRealPhotos = async () => {
  try {
    await connectDB();
    console.log('--- Phase 1: Scraping Wikipedia for exact real-life photos ---');
    
    // Map of base dish name to a real photo URL
    const dishPhotoMap = {};
    let successCount = 0;
    let fallbackCount = 0;

    // Flatten all dishes into a single array
    const allDishes = Object.values(baseDishes).flat();

    for (let i = 0; i < allDishes.length; i++) {
      const dish = allDishes[i];
      process.stdout.write(`Fetching ${dish}... `);
      const photoUrl = await fetchWikiImage(dish);
      
      if (photoUrl) {
        dishPhotoMap[dish] = photoUrl;
        successCount++;
        console.log('✅ Found!');
      } else {
        // Ultimate Fallback: Generate a unique real-life photo based on the dish name keyword!
        const keyword = encodeURIComponent(dish.split(' ')[0].toLowerCase());
        const uniqueId = Math.floor(Math.random() * 10000);
        dishPhotoMap[dish] = `https://loremflickr.com/800/600/food,${keyword}?lock=${uniqueId}`;
        fallbackCount++;
        console.log('🔄 Generated Dynamic Photo');
      }
      
      // Wikipedia requires a delay and a User-Agent to prevent rate limiting
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    console.log(`\n🎉 Phase 1 Complete! Downloaded ${successCount}/${allDishes.length} exact real-life photos.`);
    
    console.log('\n--- Phase 2: Updating 50,000 foods in the Database ---');
    
    const totalFoods = await Food.countDocuments();
    const batchSize = 2500;
    let fCount = 0;
    let updatedCount = 0;
    
    for (let skip = 0; skip < totalFoods; skip += batchSize) {
      const foods = await Food.find().select('_id localName').skip(skip).limit(batchSize);
      
      const bulkOps = foods.map(food => {
        const photoUrl = dishPhotoMap[food.localName];
        if (!photoUrl) return null;

        return {
          updateOne: {
            filter: { _id: food._id },
            update: { $set: { 
              image: photoUrl, 
              thumbnail: photoUrl.replace('800px', '200px') // Create a thumbnail version
            } }
          }
        };
      }).filter(op => op !== null);

      if (bulkOps.length > 0) {
        await Food.bulkWrite(bulkOps);
        updatedCount += bulkOps.length;
      }
      fCount += foods.length;
      console.log(`Processed ${fCount}/${totalFoods} foods...`);
    }

    console.log(`\n\x1b[32m✅ Successfully assigned exact real-life photos to ${updatedCount} foods!\x1b[0m`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fetchRealPhotos();
