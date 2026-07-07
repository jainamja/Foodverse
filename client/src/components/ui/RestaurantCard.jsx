import { motion } from 'framer-motion';
import { FiStar, FiClock, FiTruck, FiChevronRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
    >
      <Link to={`/restaurant/${restaurant._id}`} className="block h-full">
        <div className="glass-card overflow-hidden group flex flex-col h-full relative transition-all duration-300 transform-gpu hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(34,211,238,0.15)] hover:border-primary-500/30">
          {!restaurant.isActive && (
            <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold text-lg border-2 border-white px-4 py-2 rounded-xl transform -rotate-12">Closed Currently</span>
            </div>
          )}
          
          <div className="relative h-40 md:h-48 overflow-hidden">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-full object-cover transition-transform duration-700 transform-gpu group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent opacity-80" />
            <div className="absolute bottom-3 left-4 flex gap-2 flex-wrap">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg text-sm font-bold">
                <FiStar className="text-yellow-400 fill-yellow-400" />
                <span>{restaurant.rating.toFixed(1)}</span>
              </div>
              
              {restaurant.foodType === 'veg' && (
                <div className="flex items-center gap-1 bg-green-500/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Pure Veg
                </div>
              )}
              {restaurant.foodType === 'both' && (
                <div className="flex items-center gap-1 bg-green-600/80 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg border border-green-400/50">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Veg & Non-Veg
                </div>
              )}
              {restaurant.foodType === 'nonveg' && (
                <div className="flex items-center gap-1 bg-red-500/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white"></span> Non-Veg Special
                </div>
              )}
            </div>
            {restaurant.isFeatured && (
              <span className="absolute top-3 left-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                Featured
              </span>
            )}
          </div>
          
          <div className="p-5 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">{restaurant.name}</h3>
            <p className="text-gray-400 text-sm mb-4 truncate">{restaurant.cuisine.join(', ')}</p>
            
            <div className="flex items-center justify-between text-sm text-gray-300 mt-auto border-t border-white/10 pt-4">
              <div className="flex items-center gap-1">
                <FiClock className="text-primary-500" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600"></div>
              <div className="flex items-center gap-1">
                <FiTruck className="text-primary-500" />
                <span>{restaurant.deliveryFee === 0 ? 'Free' : `₹${restaurant.deliveryFee}`}</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600"></div>
              <div className="text-gray-400">Min ₹{restaurant.minOrder}</div>
            </div>
          </div>
          
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 z-20">
            <FiChevronRight size={24} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;
