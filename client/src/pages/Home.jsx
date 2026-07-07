import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import { foodAPI, restaurantAPI } from '../api/endpoints';
import FoodCard from '../components/ui/FoodCard';
import RestaurantCard from '../components/ui/RestaurantCard';
import Spinner from '../components/ui/Spinner';

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foodsRes, restsRes] = await Promise.all([
          foodAPI.getAll({ isPopular: true, limit: 8 }),
          restaurantAPI.getAll({ isFeatured: true, limit: 4 })
        ]);
        setFoods(foodsRes.data.data);
        setRestaurants(restsRes.data.data);
      } catch (err) {
        console.error('Failed to fetch home data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-10 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Craving Something <span className="gradient-text block">Delicious?</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8 max-w-lg leading-relaxed">
              Experience the best food delivery service in town. Fresh, hot, and lightning fast delivery straight to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/restaurants" className="glass-btn text-center text-lg">
                Order Now
              </Link>
              <form 
                className="relative flex-grow"
                onSubmit={(e) => {
                  e.preventDefault();
                  const val = e.target.search.value;
                  if (val) window.location.href = `/search?q=${encodeURIComponent(val)}`;
                }}
              >
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  name="search"
                  type="text"
                  placeholder="Search foods, restaurants..."
                  className="glass-input pl-12 py-3 w-full"
                />
              </form>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400">🏍️</div>
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400">🔥</div>
                <span>Fresh Food</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400">⭐</div>
                <span>Top Rated</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse-glow" />
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop"
              alt="Delicious Food"
              className="relative z-10 w-full h-[500px] object-cover rounded-3xl border border-white/10 shadow-2xl animate-float"
            />
            
            {/* Floating badges */}
            <div className="absolute top-10 -left-10 glass px-6 py-4 rounded-2xl flex items-center gap-4 z-20">
              <span className="text-3xl">⭐</span>
              <div>
                <p className="font-bold">4.9/5</p>
                <p className="text-xs text-gray-400">10k+ Reviews</p>
              </div>
            </div>
            <div className="absolute bottom-10 -right-10 glass px-6 py-4 rounded-2xl flex items-center gap-4 z-20">
              <span className="text-3xl">🚀</span>
              <div>
                <p className="font-bold">20-30 min</p>
                <p className="text-xs text-gray-400">Fast Delivery</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {loading ? (
        <Spinner />
      ) : (
        <>
          {/* Featured Restaurants */}
          <section>
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="section-title">Featured Restaurants</h2>
                <p className="text-gray-400">Top picks for you</p>
              </div>
              <Link to="/restaurants" className="flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium group transition-colors">
                View All <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {restaurants.map((restaurant, index) => (
                <RestaurantCard key={restaurant._id} restaurant={restaurant} delay={index * 0.1} />
              ))}
            </div>
          </section>

          {/* Popular Foods */}
          <section>
            <div className="mb-8">
              <h2 className="section-title">Popular Foods</h2>
              <p className="text-gray-400">Most ordered items right now</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {foods.map((food, index) => (
                <FoodCard key={food._id} food={food} delay={index * 0.1} />
              ))}
            </div>
          </section>
        </>
      )}

      {/* CTA Section */}
      <section className="relative rounded-3xl overflow-hidden mt-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-blue-600/80 backdrop-blur-md z-10" />
        <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&auto=format&fit=crop" alt="CTA bg" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 p-12 lg:p-20 text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Are you a restaurant owner?</h2>
          <p className="text-lg text-white/90 max-w-2xl mb-8">
            Partner with FoodVerse and reach thousands of new customers. Manage orders, track analytics, and grow your business with our cutting-edge platform.
          </p>
          <Link to="/register" className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors shadow-xl">
            Partner With Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
