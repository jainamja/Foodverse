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

// ============ SEED DATA ============

const users = [
  { name: 'Admin User', email: 'admin@foodverse.com', password: 'password123', role: 'admin', avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=06b6d4&color=fff&size=200' },
  { name: 'Raj Sharma', email: 'raj@foodverse.com', password: 'password123', role: 'owner', avatar: 'https://ui-avatars.com/api/?name=Raj+Sharma&background=8b5cf6&color=fff&size=200' },
  { name: 'Priya Patel', email: 'priya@foodverse.com', password: 'password123', role: 'owner', avatar: 'https://ui-avatars.com/api/?name=Priya+Patel&background=ec4899&color=fff&size=200' },
  { name: 'John Doe', email: 'john@foodverse.com', password: 'password123', role: 'customer', avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=10b981&color=fff&size=200' },
];

const getRestaurants = (ownerIds) => [
  {
    name: 'Spice Garden', description: 'Authentic North Indian cuisine with a modern twist. Famous for our tandoori specialties and rich curries.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop',
    cuisine: ['Indian', 'North Indian'], address: { street: '12 MG Road', city: 'Mumbai', state: 'Maharashtra', zipCode: '400001' },
    phone: '+91 98765 43210', rating: 4.5, numReviews: 28, deliveryTime: '30-40 min', deliveryFee: 49, minOrder: 199,
    isActive: true, isFeatured: true, owner: ownerIds[0], categories: ['Starters', 'Main Course', 'Biryani', 'Desserts', 'Drinks'],
  },
  {
    name: 'Pizza Paradise', description: 'Wood-fired artisan pizzas made with imported Italian ingredients. Thin crust perfection in every bite.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop',
    cuisine: ['Italian', 'Pizza'], address: { street: '45 Linking Road', city: 'Mumbai', state: 'Maharashtra', zipCode: '400050' },
    phone: '+91 98765 43211', rating: 4.3, numReviews: 42, deliveryTime: '25-35 min', deliveryFee: 39, minOrder: 249,
    isActive: true, isFeatured: true, owner: ownerIds[0], categories: ['Pizza', 'Pasta', 'Salads', 'Desserts', 'Drinks'],
  },
  {
    name: 'Dragon Wok', description: 'Experience the finest Chinese and Asian cuisine. From dim sum to hand-pulled noodles.',
    image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&auto=format&fit=crop',
    cuisine: ['Chinese', 'Asian'], address: { street: '78 FC Road', city: 'Pune', state: 'Maharashtra', zipCode: '411004' },
    phone: '+91 98765 43212', rating: 4.1, numReviews: 19, deliveryTime: '35-45 min', deliveryFee: 59, minOrder: 299,
    isActive: true, isFeatured: false, owner: ownerIds[0], categories: ['Starters', 'Soups', 'Noodles', 'Rice', 'Desserts'],
  },
  {
    name: 'Sushi Zen', description: 'Premium Japanese sushi and sashimi prepared by master chefs. Fresh fish flown in daily.',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&auto=format&fit=crop',
    cuisine: ['Japanese', 'Sushi'], address: { street: '23 Bandra West', city: 'Mumbai', state: 'Maharashtra', zipCode: '400050' },
    phone: '+91 98765 43213', rating: 4.7, numReviews: 35, deliveryTime: '40-50 min', deliveryFee: 79, minOrder: 499,
    isActive: true, isFeatured: true, owner: ownerIds[0], categories: ['Sushi', 'Sashimi', 'Ramen', 'Tempura', 'Drinks'],
  },
  {
    name: 'Taco Fiesta', description: 'Vibrant Mexican flavors with handmade tortillas, fresh guacamole, and signature salsas.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop',
    cuisine: ['Mexican', 'Latin American'], address: { street: '56 Koregaon Park', city: 'Pune', state: 'Maharashtra', zipCode: '411001' },
    phone: '+91 98765 43214', rating: 4.2, numReviews: 22, deliveryTime: '25-35 min', deliveryFee: 49, minOrder: 199,
    isActive: true, isFeatured: false, owner: ownerIds[1], categories: ['Tacos', 'Burritos', 'Quesadillas', 'Sides', 'Drinks'],
  },
  {
    name: 'Burger Barn', description: 'Gourmet burgers crafted with premium beef and fresh, locally-sourced ingredients.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&auto=format&fit=crop',
    cuisine: ['American', 'Burgers'], address: { street: '89 Hill Road', city: 'Mumbai', state: 'Maharashtra', zipCode: '400050' },
    phone: '+91 98765 43215', rating: 4.4, numReviews: 56, deliveryTime: '20-30 min', deliveryFee: 39, minOrder: 149,
    isActive: true, isFeatured: true, owner: ownerIds[1], categories: ['Burgers', 'Fries', 'Shakes', 'Sides', 'Drinks'],
  },
  {
    name: 'Thai Orchid', description: 'Traditional Thai recipes with fresh herbs and spices. Authentic pad thai, curries, and more.',
    image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&auto=format&fit=crop',
    cuisine: ['Thai', 'Asian'], address: { street: '34 Juhu Beach', city: 'Mumbai', state: 'Maharashtra', zipCode: '400049' },
    phone: '+91 98765 43216', rating: 4.3, numReviews: 18, deliveryTime: '35-45 min', deliveryFee: 59, minOrder: 249,
    isActive: true, isFeatured: false, owner: ownerIds[1], categories: ['Starters', 'Curries', 'Noodles', 'Rice', 'Desserts'],
  },
  {
    name: 'Mediterranean Bliss', description: 'Healthy Mediterranean flavors with fresh hummus, falafel, and grilled meats.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop',
    cuisine: ['Mediterranean', 'Healthy'], address: { street: '67 Connaught Place', city: 'Delhi', state: 'Delhi', zipCode: '110001' },
    phone: '+91 98765 43217', rating: 4.6, numReviews: 31, deliveryTime: '30-40 min', deliveryFee: 49, minOrder: 249,
    isActive: true, isFeatured: true, owner: ownerIds[1], categories: ['Mezze', 'Grills', 'Wraps', 'Salads', 'Desserts'],
  },
];

const getFoods = (restaurantIds) => [
  // Spice Garden (Indian)
  { name: 'Butter Chicken', description: 'Tender chicken in a rich, creamy tomato-based sauce with aromatic spices.', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=800&auto=format&fit=crop', price: 349, originalPrice: 429, category: 'Main Course', restaurant: restaurantIds[0], ingredients: ['Chicken', 'Tomato', 'Cream', 'Butter', 'Spices'], rating: 4.6, numReviews: 15, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '25-30 min' },
  { name: 'Paneer Tikka Masala', description: 'Grilled cottage cheese cubes in a spiced onion-tomato gravy.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop', price: 299, category: 'Main Course', restaurant: restaurantIds[0], ingredients: ['Paneer', 'Bell Peppers', 'Onion', 'Spices', 'Cream'], rating: 4.4, numReviews: 12, isVeg: true, isFeatured: true, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Hyderabadi Biryani', description: 'Fragrant basmati rice layered with spiced meat and saffron.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop', price: 399, originalPrice: 479, category: 'Biryani', restaurant: restaurantIds[0], ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Yogurt', 'Spices'], rating: 4.8, numReviews: 20, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '35-40 min' },
  { name: 'Samosa (4 pcs)', description: 'Crispy golden pastry filled with spiced potatoes and peas.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop', price: 149, category: 'Starters', restaurant: restaurantIds[0], ingredients: ['Potato', 'Peas', 'Flour', 'Spices'], rating: 4.2, numReviews: 8, isVeg: true, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Gulab Jamun (4 pcs)', description: 'Soft milk-solid dumplings soaked in rose-flavored sugar syrup.', image: 'https://images.unsplash.com/photo-1666190020509-c9e0e4ed9ea0?w=800&auto=format&fit=crop', price: 179, category: 'Desserts', restaurant: restaurantIds[0], ingredients: ['Khoya', 'Sugar', 'Rose Water', 'Cardamom'], rating: 4.5, numReviews: 10, isVeg: true, preparationTime: '10-15 min' },

  // Pizza Paradise (Italian)
  { name: 'Margherita Pizza', description: 'Classic pizza with San Marzano tomato sauce, fresh mozzarella, and basil.', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop', price: 349, category: 'Pizza', restaurant: restaurantIds[1], ingredients: ['Mozzarella', 'Tomato Sauce', 'Basil', 'Olive Oil'], rating: 4.5, numReviews: 18, isVeg: true, isFeatured: true, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Pepperoni Pizza', description: 'Loaded with spicy pepperoni, mozzarella cheese, and tangy tomato sauce.', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop', price: 449, originalPrice: 529, category: 'Pizza', restaurant: restaurantIds[1], ingredients: ['Pepperoni', 'Mozzarella', 'Tomato Sauce', 'Oregano'], rating: 4.6, numReviews: 22, isVeg: false, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Alfredo Pasta', description: 'Creamy Alfredo sauce with fettuccine pasta and parmesan cheese.', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop', price: 329, category: 'Pasta', restaurant: restaurantIds[1], ingredients: ['Fettuccine', 'Cream', 'Parmesan', 'Garlic', 'Butter'], rating: 4.3, numReviews: 14, isVeg: true, isFeatured: true, preparationTime: '15-20 min' },
  { name: 'Tiramisu', description: 'Classic Italian dessert with layers of espresso-soaked ladyfingers and mascarpone cream.', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop', price: 249, category: 'Desserts', restaurant: restaurantIds[1], ingredients: ['Mascarpone', 'Espresso', 'Ladyfingers', 'Cocoa'], rating: 4.7, numReviews: 16, isVeg: true, isPopular: true, preparationTime: '10 min' },
  { name: 'Caesar Salad', description: 'Crisp romaine lettuce with Caesar dressing, croutons, and shaved parmesan.', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800&auto=format&fit=crop', price: 249, category: 'Salads', restaurant: restaurantIds[1], ingredients: ['Romaine', 'Parmesan', 'Croutons', 'Caesar Dressing'], rating: 4.1, numReviews: 9, isVeg: true, preparationTime: '10 min' },

  // Dragon Wok (Chinese)
  { name: 'Kung Pao Chicken', description: 'Spicy stir-fried chicken with peanuts, vegetables, and chili peppers.', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&auto=format&fit=crop', price: 349, category: 'Starters', restaurant: restaurantIds[2], ingredients: ['Chicken', 'Peanuts', 'Bell Peppers', 'Soy Sauce', 'Chili'], rating: 4.3, numReviews: 11, isVeg: false, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Vegetable Hakka Noodles', description: 'Wok-tossed noodles with fresh vegetables and Indo-Chinese sauces.', image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&auto=format&fit=crop', price: 249, category: 'Noodles', restaurant: restaurantIds[2], ingredients: ['Noodles', 'Cabbage', 'Carrot', 'Bell Peppers', 'Soy Sauce'], rating: 4.0, numReviews: 8, isVeg: true, isFeatured: true, preparationTime: '15-20 min' },
  { name: 'Manchurian Fried Rice', description: 'Fragrant fried rice with crispy vegetable manchurian balls.', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop', price: 279, category: 'Rice', restaurant: restaurantIds[2], ingredients: ['Rice', 'Vegetables', 'Soy Sauce', 'Cornflour', 'Ginger-Garlic'], rating: 4.2, numReviews: 7, isVeg: true, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Hot & Sour Soup', description: 'Tangy and spicy soup with tofu, mushrooms, and bamboo shoots.', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop', price: 179, category: 'Soups', restaurant: restaurantIds[2], ingredients: ['Tofu', 'Mushrooms', 'Vinegar', 'Soy Sauce', 'Cornstarch'], rating: 4.1, numReviews: 6, isVeg: true, preparationTime: '10-15 min' },
  { name: 'Chilli Chicken', description: 'Crispy fried chicken tossed with green chillies, soy sauce, and garlic.', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&auto=format&fit=crop', price: 329, category: 'Starters', restaurant: restaurantIds[2], ingredients: ['Chicken', 'Green Chilli', 'Soy Sauce', 'Garlic', 'Onion'], rating: 4.4, numReviews: 9, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '20-25 min' },

  // Sushi Zen (Japanese)
  { name: 'Salmon Nigiri (6 pcs)', description: 'Fresh Atlantic salmon on hand-pressed sushi rice.', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop', price: 499, category: 'Sushi', restaurant: restaurantIds[3], ingredients: ['Salmon', 'Sushi Rice', 'Wasabi', 'Nori'], rating: 4.8, numReviews: 14, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '15-20 min' },
  { name: 'California Roll (8 pcs)', description: 'Crab meat, avocado, and cucumber wrapped in sushi rice and nori.', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&auto=format&fit=crop', price: 449, category: 'Sushi', restaurant: restaurantIds[3], ingredients: ['Crab', 'Avocado', 'Cucumber', 'Sushi Rice', 'Nori'], rating: 4.6, numReviews: 12, isVeg: false, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Tonkotsu Ramen', description: 'Rich pork bone broth with thin noodles, chashu pork, and soft-boiled egg.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop', price: 449, originalPrice: 549, category: 'Ramen', restaurant: restaurantIds[3], ingredients: ['Pork Broth', 'Ramen Noodles', 'Chashu Pork', 'Egg', 'Green Onion'], rating: 4.7, numReviews: 16, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '25-30 min' },
  { name: 'Tempura Udon', description: 'Thick wheat noodles in a savory dashi broth with crispy prawn tempura.', image: 'https://images.unsplash.com/photo-1618841557871-b4664fbf0cb3?w=800&auto=format&fit=crop', price: 399, category: 'Tempura', restaurant: restaurantIds[3], ingredients: ['Udon Noodles', 'Prawn', 'Dashi Broth', 'Tempura Batter'], rating: 4.5, numReviews: 10, isVeg: false, preparationTime: '20-25 min' },
  { name: 'Edamame', description: 'Steamed young soybeans lightly salted - a perfect appetizer.', image: 'https://images.unsplash.com/photo-1564093497595-593b96d80f5b?w=800&auto=format&fit=crop', price: 199, category: 'Starters', restaurant: restaurantIds[3], ingredients: ['Soybeans', 'Sea Salt'], rating: 4.2, numReviews: 8, isVeg: true, preparationTime: '5-10 min' },

  // Taco Fiesta (Mexican)
  { name: 'Chicken Tacos (3 pcs)', description: 'Soft corn tortillas filled with grilled chicken, salsa, and fresh cilantro.', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop', price: 299, category: 'Tacos', restaurant: restaurantIds[4], ingredients: ['Chicken', 'Tortilla', 'Salsa', 'Cilantro', 'Lime'], rating: 4.4, numReviews: 11, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Beef Burrito', description: 'Large flour tortilla stuffed with seasoned beef, rice, beans, cheese, and sour cream.', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&auto=format&fit=crop', price: 399, originalPrice: 479, category: 'Burritos', restaurant: restaurantIds[4], ingredients: ['Beef', 'Rice', 'Beans', 'Cheese', 'Sour Cream', 'Tortilla'], rating: 4.5, numReviews: 13, isVeg: false, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Guacamole & Chips', description: 'Fresh avocado guacamole with crispy tortilla chips.', image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=800&auto=format&fit=crop', price: 229, category: 'Sides', restaurant: restaurantIds[4], ingredients: ['Avocado', 'Tomato', 'Onion', 'Lime', 'Tortilla Chips'], rating: 4.3, numReviews: 9, isVeg: true, isFeatured: true, preparationTime: '10-15 min' },
  { name: 'Cheese Quesadilla', description: 'Crispy grilled tortilla loaded with melted cheese and jalapeños.', image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&auto=format&fit=crop', price: 249, category: 'Quesadillas', restaurant: restaurantIds[4], ingredients: ['Tortilla', 'Cheese', 'Jalapeños', 'Bell Peppers'], rating: 4.2, numReviews: 7, isVeg: true, preparationTime: '10-15 min' },
  { name: 'Churros with Chocolate', description: 'Crispy cinnamon sugar churros served with warm chocolate dipping sauce.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop', price: 199, category: 'Desserts', restaurant: restaurantIds[4], ingredients: ['Flour', 'Cinnamon', 'Sugar', 'Chocolate'], rating: 4.6, numReviews: 12, isVeg: true, isPopular: true, preparationTime: '10-15 min' },

  // Burger Barn (American)
  { name: 'Classic Cheeseburger', description: 'Juicy beef patty with American cheese, lettuce, tomato, and special sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop', price: 299, category: 'Burgers', restaurant: restaurantIds[5], ingredients: ['Beef Patty', 'American Cheese', 'Lettuce', 'Tomato', 'Special Sauce'], rating: 4.5, numReviews: 24, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '15-20 min' },
  { name: 'BBQ Bacon Burger', description: 'Smoky BBQ sauce, crispy bacon, cheddar cheese, and caramelized onions.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop', price: 399, originalPrice: 479, category: 'Burgers', restaurant: restaurantIds[5], ingredients: ['Beef Patty', 'Bacon', 'BBQ Sauce', 'Cheddar', 'Onion'], rating: 4.7, numReviews: 19, isVeg: false, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Truffle Fries', description: 'Crispy golden fries drizzled with truffle oil and parmesan.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop', price: 229, category: 'Fries', restaurant: restaurantIds[5], ingredients: ['Potatoes', 'Truffle Oil', 'Parmesan', 'Herbs'], rating: 4.4, numReviews: 15, isVeg: true, isFeatured: true, preparationTime: '10-15 min' },
  { name: 'Oreo Milkshake', description: 'Thick creamy milkshake blended with crushed Oreo cookies.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop', price: 199, category: 'Shakes', restaurant: restaurantIds[5], ingredients: ['Milk', 'Ice Cream', 'Oreo Cookies', 'Whipped Cream'], rating: 4.6, numReviews: 20, isVeg: true, isPopular: true, preparationTime: '5-10 min' },
  { name: 'Chicken Wings (8 pcs)', description: 'Crispy fried chicken wings tossed in your choice of Buffalo or BBQ sauce.', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&auto=format&fit=crop', price: 349, category: 'Sides', restaurant: restaurantIds[5], ingredients: ['Chicken Wings', 'Buffalo Sauce', 'Celery', 'Blue Cheese Dip'], rating: 4.3, numReviews: 14, isVeg: false, isFeatured: true, preparationTime: '20-25 min' },

  // Thai Orchid (Thai)
  { name: 'Pad Thai', description: 'Stir-fried rice noodles with prawns, tofu, bean sprouts, and tamarind sauce.', image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=800&auto=format&fit=crop', price: 349, category: 'Noodles', restaurant: restaurantIds[6], ingredients: ['Rice Noodles', 'Prawns', 'Tofu', 'Bean Sprouts', 'Tamarind'], rating: 4.5, numReviews: 10, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '20-25 min' },
  { name: 'Green Curry', description: 'Aromatic Thai green curry with coconut milk, Thai basil, and vegetables.', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&auto=format&fit=crop', price: 329, category: 'Curries', restaurant: restaurantIds[6], ingredients: ['Coconut Milk', 'Green Curry Paste', 'Thai Basil', 'Bamboo Shoots', 'Bell Peppers'], rating: 4.4, numReviews: 9, isVeg: true, isPopular: true, preparationTime: '25-30 min' },
  { name: 'Tom Yum Soup', description: 'Hot and sour Thai soup with shrimp, lemongrass, and mushrooms.', image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=800&auto=format&fit=crop', price: 249, category: 'Starters', restaurant: restaurantIds[6], ingredients: ['Shrimp', 'Lemongrass', 'Galangal', 'Lime', 'Mushrooms'], rating: 4.6, numReviews: 11, isVeg: false, isFeatured: true, preparationTime: '15-20 min' },
  { name: 'Mango Sticky Rice', description: 'Sweet coconut sticky rice served with fresh ripe mango slices.', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&auto=format&fit=crop', price: 219, category: 'Desserts', restaurant: restaurantIds[6], ingredients: ['Sticky Rice', 'Mango', 'Coconut Milk', 'Sugar'], rating: 4.7, numReviews: 13, isVeg: true, isPopular: true, preparationTime: '10-15 min' },
  { name: 'Thai Spring Rolls (4 pcs)', description: 'Crispy rolls filled with glass noodles, vegetables, and sweet chili sauce.', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800&auto=format&fit=crop', price: 199, category: 'Starters', restaurant: restaurantIds[6], ingredients: ['Spring Roll Wrapper', 'Glass Noodles', 'Cabbage', 'Carrot', 'Sweet Chili Sauce'], rating: 4.2, numReviews: 7, isVeg: true, preparationTime: '15-20 min' },

  // Mediterranean Bliss
  { name: 'Falafel Wrap', description: 'Crispy falafel balls with hummus, tahini, and fresh veggies in warm pita.', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&auto=format&fit=crop', price: 279, category: 'Wraps', restaurant: restaurantIds[7], ingredients: ['Chickpeas', 'Pita Bread', 'Hummus', 'Tahini', 'Lettuce', 'Tomato'], rating: 4.5, numReviews: 14, isVeg: true, isFeatured: true, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Chicken Shawarma', description: 'Tender marinated chicken wrapped in fresh pita with garlic sauce and pickles.', image: 'https://images.unsplash.com/photo-1561651823-34feb02250e4?w=800&auto=format&fit=crop', price: 329, originalPrice: 399, category: 'Wraps', restaurant: restaurantIds[7], ingredients: ['Chicken', 'Pita', 'Garlic Sauce', 'Pickles', 'Lettuce'], rating: 4.6, numReviews: 18, isVeg: false, isPopular: true, preparationTime: '15-20 min' },
  { name: 'Hummus & Pita Platter', description: 'Creamy chickpea hummus served with warm pita bread and olive oil.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&auto=format&fit=crop', price: 199, category: 'Mezze', restaurant: restaurantIds[7], ingredients: ['Chickpeas', 'Tahini', 'Lemon', 'Garlic', 'Olive Oil', 'Pita'], rating: 4.3, numReviews: 10, isVeg: true, isFeatured: true, preparationTime: '10 min' },
  { name: 'Greek Salad', description: 'Fresh cucumber, tomatoes, olives, red onion, and feta cheese with olive oil dressing.', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop', price: 249, category: 'Salads', restaurant: restaurantIds[7], ingredients: ['Cucumber', 'Tomato', 'Olives', 'Feta Cheese', 'Red Onion', 'Olive Oil'], rating: 4.4, numReviews: 9, isVeg: true, preparationTime: '10 min' },
  { name: 'Lamb Kebab Platter', description: 'Grilled lamb kebabs with rice pilaf, grilled veggies, and tzatziki sauce.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop', price: 499, originalPrice: 599, category: 'Grills', restaurant: restaurantIds[7], ingredients: ['Lamb', 'Rice', 'Vegetables', 'Tzatziki', 'Spices'], rating: 4.7, numReviews: 15, isVeg: false, isFeatured: true, isPopular: true, preparationTime: '25-30 min' },
  { name: 'Baklava (4 pcs)', description: 'Layers of flaky phyllo pastry filled with crushed nuts and honey syrup.', image: 'https://images.unsplash.com/photo-1519676867240-f03562e64571?w=800&auto=format&fit=crop', price: 229, category: 'Desserts', restaurant: restaurantIds[7], ingredients: ['Phyllo Pastry', 'Pistachios', 'Walnuts', 'Honey', 'Butter'], rating: 4.5, numReviews: 11, isVeg: true, isPopular: true, preparationTime: '5-10 min' },
];

const importData = async () => {
  try {
    await connectDB();

    // Clear all collections
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Food.deleteMany();
    await Review.deleteMany();
    await Cart.deleteMany();
    await Order.deleteMany();
    await Favorite.deleteMany();

    console.log('\x1b[31mData destroyed\x1b[0m');

    // Hash passwords and create users
    const salt = await bcrypt.genSalt(10);
    const hashedUsers = await Promise.all(
      users.map(async (u) => ({
        ...u,
        password: await bcrypt.hash(u.password, salt),
      }))
    );
    const createdUsers = await User.insertMany(hashedUsers);
    console.log('\x1b[32m✓ Users seeded\x1b[0m');

    const ownerIds = [createdUsers[1]._id, createdUsers[2]._id];
    const customerId = createdUsers[3]._id;

    // Create restaurants
    const restaurantData = getRestaurants(ownerIds);
    const createdRestaurants = await Restaurant.insertMany(restaurantData);
    console.log('\x1b[32m✓ Restaurants seeded\x1b[0m');

    const restaurantIds = createdRestaurants.map((r) => r._id);

    // Create foods
    const foodData = getFoods(restaurantIds);
    const createdFoods = await Food.insertMany(foodData);
    console.log(`\x1b[32m✓ ${createdFoods.length} Food items seeded\x1b[0m`);

    // Create sample reviews
    const reviews = [];
    for (let i = 0; i < createdFoods.length && i < 15; i++) {
      reviews.push({
        user: customerId,
        food: createdFoods[i]._id,
        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5
        comment: [
          'Absolutely delicious! Will order again.',
          'Great taste and perfect portions.',
          'One of the best I\'ve had. Highly recommend!',
          'Really enjoyed this. Fresh and flavorful.',
          'Excellent quality. Fast delivery too!',
        ][Math.floor(Math.random() * 5)],
      });
    }
    await Review.insertMany(reviews);
    console.log('\x1b[32m✓ Reviews seeded\x1b[0m');

    console.log('\n\x1b[32m✅ All data imported successfully!\x1b[0m');
    console.log('\n\x1b[36mLogin credentials:\x1b[0m');
    console.log('  Admin:    admin@foodverse.com / password123');
    console.log('  Owner 1:  raj@foodverse.com / password123');
    console.log('  Owner 2:  priya@foodverse.com / password123');
    console.log('  Customer: john@foodverse.com / password123\n');

    process.exit();
  } catch (err) {
    console.error(`\x1b[31m✗ Error: ${err.message}\x1b[0m`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    await Restaurant.deleteMany();
    await Food.deleteMany();
    await Review.deleteMany();
    await Cart.deleteMany();
    await Order.deleteMany();
    await Favorite.deleteMany();
    console.log('\x1b[31m✗ All data destroyed\x1b[0m');
    process.exit();
  } catch (err) {
    console.error(`\x1b[31m✗ Error: ${err.message}\x1b[0m`);
    process.exit(1);
  }
};

// Run with -d flag to destroy
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
