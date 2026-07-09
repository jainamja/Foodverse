import { motion } from 'framer-motion';
import { FiStar, FiClock, FiTruck, FiMapPin, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SearchRestaurantCard = ({ restaurant, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="glass-card overflow-hidden group flex flex-col md:flex-row mb-4 hover:border-primary-500/30 transition-colors"
    >
      <div className="relative h-36 md:h-auto md:w-56 flex-shrink-0 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {!restaurant.isActive && (
          <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white font-bold border border-white px-3 py-1 rounded-lg bg-black/50">Closed</span>
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow justify-center relative">
        <div className="flex justify-between items-start mb-1">
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">{restaurant.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg text-sm font-bold w-max">
                <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
                <span>{restaurant.rating.toFixed(1)}</span>
              </div>
              
              {restaurant.foodType === 'veg' && (
                <div className="flex items-center gap-1 bg-green-500/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg w-max">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Pure Veg
                </div>
              )}
              {restaurant.foodType === 'both' && (
                <div className="flex items-center gap-1 bg-green-600/80 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg border border-green-400/50 w-max">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Veg & Non-Veg
                </div>
              )}
              {restaurant.foodType === 'nonveg' && (
                <div className="flex items-center gap-1 bg-red-500/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg w-max">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Non-Veg Special
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-2 truncate">{restaurant.cuisine.join(', ')}</p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300 mb-3">
          <div className="flex items-center gap-1">
            <FiClock className="text-primary-500" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          {restaurant.distanceFormatted && (
            <div className="flex items-center gap-1">
              <FiMapPin className="text-primary-500" />
              <span>{restaurant.distanceFormatted}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <FiTruck className="text-primary-500" />
            <span>{restaurant.deliveryFee === 0 ? 'Free' : `₹${restaurant.deliveryFee}`}</span>
          </div>
        </div>

        {/* If this restaurant matched because of specific foods, highlight them */}
        {restaurant.matchType === 'food' && restaurant.matchedFoods?.length > 0 && (
          <div className="mt-2 bg-primary-900/20 border border-primary-500/20 rounded-xl p-3 flex justify-between items-center">
            <div className="flex-1 mr-4">
              <p className="text-sm font-semibold text-primary-300">
                Matches: {restaurant.matchedFoods.slice(0, 2).map(f => f.name).join(', ')}
                {restaurant.matchedFoods.length > 2 && <span className="text-gray-400"> + {restaurant.matchedFoods.length - 2} more</span>}
              </p>
              <p className="text-xs text-gray-400 mt-1">Starting from <span className="text-white font-bold">₹{restaurant.startingPrice}</span></p>
            </div>
            <Link 
              to={`/restaurant/${restaurant._id}?highlight=${encodeURIComponent(restaurant.matchedFoods[0].name)}`}
              className="bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors flex items-center gap-1 shadow-lg shadow-primary-500/30"
            >
              View Menu <FiChevronRight />
            </Link>
          </div>
        )}

        {restaurant.matchType === 'restaurant' && (
          <div className="mt-2">
            <Link 
              to={`/restaurant/${restaurant._id}`}
              className="inline-block bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
            >
              Visit Restaurant
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SearchRestaurantCard;
