import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { restaurantAPI, foodAPI } from '../api/endpoints';
import FoodCard from '../components/ui/FoodCard';
import Spinner from '../components/ui/Spinner';
import { FiStar, FiClock, FiTruck, FiMapPin } from 'react-icons/fi';
import { motion } from 'framer-motion';

const RestaurantDetails = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [restaurant, setRestaurant] = useState(null);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [restRes, foodsRes] = await Promise.all([
          restaurantAPI.getById(id),
          foodAPI.getByRestaurant(id)
        ]);
        setRestaurant(restRes.data.data);
        setFoods(foodsRes.data.data);
        
        // Handle highlight param from global search
        const highlight = searchParams.get('highlight');
        if (highlight && foodsRes.data.data.length > 0) {
          const matchedFood = foodsRes.data.data.find(f => f.name.toLowerCase().includes(highlight.toLowerCase()));
          if (matchedFood) {
            setActiveCategory(matchedFood.category);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, searchParams]);

  if (loading) return <Spinner />;
  if (!restaurant) return <div className="text-center py-20 text-2xl font-bold">Restaurant not found</div>;

  const categories = ['All', ...new Set(foods.map(f => f.category))];
  const filteredFoods = activeCategory === 'All' ? foods : foods.filter(f => f.category === activeCategory);

  return (
    <div className="pb-20">
      {/* Restaurant Header */}
      <div className="glass rounded-3xl overflow-hidden mb-12 relative z-10">
        <div className="h-64 md:h-80 relative">
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{restaurant.name}</h1>
                <p className="text-gray-300 text-lg mb-4">{restaurant.cuisine.join(', ')}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg text-white">
                    <FiStar className="text-yellow-400 fill-yellow-400" size={16} />
                    <span>{restaurant.rating.toFixed(1)}</span>
                    <span className="text-gray-300">({restaurant.numReviews}+ ratings)</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-300 bg-black/40 px-3 py-1.5 rounded-lg">
                    <FiClock /> {restaurant.deliveryTime}
                  </div>
                  <div className="flex items-center gap-1 text-gray-300 bg-black/40 px-3 py-1.5 rounded-lg">
                    <FiTruck /> {restaurant.deliveryFee === 0 ? 'Free Delivery' : `₹${restaurant.deliveryFee}`}
                  </div>
                  <div className="flex items-center gap-1 text-gray-300 bg-black/40 px-3 py-1.5 rounded-lg">
                    <FiMapPin /> {restaurant.address.city}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-10 border-t border-white/10 bg-white/5">
          <p className="text-gray-300">{restaurant.description}</p>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-8 hide-scrollbar sticky top-20 z-30 bg-[#0a0a0f]/90 backdrop-blur-md py-4">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-xl font-medium transition-all ${
              activeCategory === category
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                : 'glass-btn-outline'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items */}
      {categories.filter(c => activeCategory === 'All' || activeCategory === c).map(category => {
        const catFoods = category === 'All' ? [] : filteredFoods.filter(f => f.category === category);
        if (category === 'All') return null;
        if (catFoods.length === 0) return null;

        return (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              {category}
              <span className="text-sm font-normal text-gray-400 bg-white/10 px-3 py-1 rounded-full">{catFoods.length}</span>
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {catFoods.map((food, index) => (
                <FoodCard key={food._id} food={food} delay={index * 0.05} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RestaurantDetails;
