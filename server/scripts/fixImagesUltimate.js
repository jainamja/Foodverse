const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Food = require('../models/Food');
const Restaurant = require('../models/Restaurant');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
};

// Massive image dictionary
const imageCategories = {
  pizza: [
    "1513104890138-7c0014e04caa", "1565299624946-b28f40a0ae38", "1534308983496-4fbf1a0d0bf2",
    "1574071318508-1cdbab80d002", "1628840042765-356cda07504e", "1590947132387-155cc3be7ce1",
    "1571407970349-bc10e586e113", "1604382354936-07c5d9983bd3", "1576458088443-04a19bb13da6"
  ],
  burger: [
    "1568901346375-23c9450c58cd", "1550547660-d9450f859349", "1572802419224-296b0aeee0d9",
    "1586816001966-79b73bd4704f", "1553979459-d2229ba7433b", "1594212204739-fa2f1c8340d3",
    "1596662951497-10536c05eb74"
  ],
  indianVeg: [
    "1631452180519-c014fe946bc0", "1565557623262-b51c2513a641", "1633945274405-b6c8069047b0",
    "1589301760014-d929f3979dbc", "1589301773809-54da9d4e511b", "1601050690597-df0568f70950",
    "1546833999-b9f581a1996d", "1626132647523-66f5bf380027", "1606491956689-2ea866880c84",
    "1626777241320-f51957262088", "1585937421612-70a008356fbe", "1630164871983-a9dcbdb0195a"
  ],
  indianNonVeg: [
    "1603894584373-5ac82b2ae398", "1563379091339-03b21ab4a4f8", "1617692855027-33b14f061079",
    "1599084924616-e9e03d408eb2", "1544025162-8360d80c3c86", "1593504049898-28ba895bd9dc",
    "1631515242808-490333246eb4"
  ],
  asian: [
    "1557872943-16a5ac26437e", "1569718212165-3a8278d5f624", "1579871494447-9811cf80d66c",
    "1625220194771-7ebdea0b70b9", "1540189549336-e6e99c3679fe", "1582878826629-293677b102b4"
  ],
  dessert: [
    "1551024601-bec78aea704b", "1578985545062-69928b1ea383", "1488477181946-6428a0291777",
    "1563729784474-d77dbb933a9e", "1495147466023-3860fc7e2709", "1550617931-e17a7b70d2c3"
  ],
  drink: [
    "1513558161293-cdef17046843", "1497935586351-b67a49e012bf", "1544148103-0773bf10d330",
    "1587885018151-512c0199e525", "1556679343-c7306c1976bc", "1572490122747-398e3ff1134a"
  ],
  salad: [
    "1512621776951-a57141f2eefd", "1546069901-ba6e8aa3cb28", "1540420773420-3366772f4999",
    "1604908176997-125f25cc6f3d"
  ],
  generic: [
    "1504674900247-0877df9cc836", "1490818387583-1b0ba687a3fc", "1414235077428-9711455e1236",
    "1476224203421-9e2850937c42", "1555939594-58d7cb561ad1", "1482049149308-0eb11a0c7c0b",
    "1484723091781-fa8947e25fb8", "1504544750208-dc0358e63f7f", "1473093295043-cdd812d0e601"
  ]
};

const restCategories = {
  modern: [
    "1517248135467-4c7edcad34c4", "1552566626-52f8b828add9", "1555396273-367ea4eb4db5",
    "1424847651115-4a5d783d291e", "1559339352-11d035aa65de", "1550966871-3ed3cdb5ed0c",
    "1466978913421-bac2e2e750a3", "1537047902404-59a566eb92f1", "1514933651103-005eeca2a88d"
  ]
};

const getRandomImage = (categoryArray) => {
  const id = categoryArray[Math.floor(Math.random() * categoryArray.length)];
  return {
    image: `https://images.unsplash.com/photo-${id}?w=800&auto=format&fit=crop`,
    thumbnail: `https://images.unsplash.com/photo-${id}?w=200&auto=format&fit=crop`
  };
};

const categorizeFood = (name) => {
  const n = name.toLowerCase();
  if (/(pizza)/i.test(n)) return imageCategories.pizza;
  if (/(burger|cheeseburger)/i.test(n)) return imageCategories.burger;
  if (/(chicken|mutton|fish|prawn|meat|beef|kebab|tikka|biryani)/i.test(n)) return imageCategories.indianNonVeg;
  if (/(paneer|dal|chole|rajma|aloo|gobi|bhindi|samosa|dosa|idli|vada|bhaji|naan)/i.test(n)) return imageCategories.indianVeg;
  if (/(sushi|momo|ramen|noodle|rice|manchurian|asian)/i.test(n)) return imageCategories.asian;
  if (/(cake|ice cream|jamun|sweet|dessert|chocolate)/i.test(n)) return imageCategories.dessert;
  if (/(shake|coffee|tea|drink|cola|juice|soda|latte)/i.test(n)) return imageCategories.drink;
  if (/(salad|bowl|fruit|healthy)/i.test(n)) return imageCategories.salad;
  
  return imageCategories.generic;
};

const fixImagesUltimate = async () => {
  try {
    await connectDB();
    console.log('--- Scanning and Diversifying Food Images ---');
    
    // Fix Foods
    const totalFoods = await Food.countDocuments();
    const batchSize = 2000;
    let fCount = 0;
    
    for (let skip = 0; skip < totalFoods; skip += batchSize) {
      const foods = await Food.find().select('_id name').skip(skip).limit(batchSize);
      
      const bulkOps = foods.map(food => {
        const categoryArray = categorizeFood(food.name);
        const imgs = getRandomImage(categoryArray);
        
        return {
          updateOne: {
            filter: { _id: food._id },
            update: { $set: { image: imgs.image, thumbnail: imgs.thumbnail } }
          }
        };
      });

      if (bulkOps.length > 0) await Food.bulkWrite(bulkOps);
      fCount += foods.length;
      console.log(`Processed ${fCount}/${totalFoods} foods...`);
    }

    console.log('--- Scanning and Diversifying Restaurant Images ---');
    // Fix Restaurants
    const totalRests = await Restaurant.countDocuments();
    let rCount = 0;

    for (let skip = 0; skip < totalRests; skip += batchSize) {
      const rests = await Restaurant.find().select('_id').skip(skip).limit(batchSize);
      
      const bulkOps = rests.map(rest => {
        const imgs = getRandomImage(restCategories.modern);
        return {
          updateOne: {
            filter: { _id: rest._id },
            update: { $set: { image: imgs.image, thumbnail: imgs.thumbnail } }
          }
        };
      });

      if (bulkOps.length > 0) await Restaurant.bulkWrite(bulkOps);
      rCount += rests.length;
      console.log(`Processed ${rCount}/${totalRests} restaurants...`);
    }

    console.log('\x1b[32m✅ Successfully replaced all duplicate placeholder images with diverse, high-quality photos!\x1b[0m');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixImagesUltimate();
