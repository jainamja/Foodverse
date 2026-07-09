import { motion } from 'framer-motion';
import { FiPlus, FiStar, FiClock } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

const FoodCard = ({ food, delay = 0 }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAddToCart = async () => {
    const success = await addToCart(food._id, food.name, food.price, food.image, food.restaurant);
    if (success) {
      showToast(`Added ${food.name} to cart`);
    } else {
      showToast('Failed to add to cart', 'error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card overflow-hidden group flex flex-col h-full transition-all duration-300 transform-gpu hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(34,211,238,0.15)] hover:border-primary-500/30"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover transition-transform duration-500 transform-gpu group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {food.isPopular && (
            <span className="bg-primary-500/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white shadow-lg">
              Popular
            </span>
          )}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-transparent to-black/20">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2 pr-2">
            {food.foodType === 'veg' && (
              <div className="flex-shrink-0 w-4 h-4 border border-green-500 flex items-center justify-center rounded-sm bg-white/10 backdrop-blur-sm shadow-sm">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
              </div>
            )}
            {food.foodType === 'egg' && (
              <div className="flex-shrink-0 w-4 h-4 border border-yellow-500 flex items-center justify-center rounded-sm bg-white/10 backdrop-blur-sm shadow-sm">
                <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.5)]"></div>
              </div>
            )}
            {food.foodType === 'nonveg' && (
              <div className="flex-shrink-0 w-4 h-4 border border-red-500 flex items-center justify-center rounded-sm bg-white/10 backdrop-blur-sm shadow-sm">
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
              </div>
            )}
            <h3 className="text-base font-bold text-white truncate group-hover:text-primary-400 transition-colors duration-300">{food.name}</h3>
          </div>
          <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg">
            <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
            <span className="text-sm font-medium">{food.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <p className="text-gray-400 text-xs line-clamp-2 mb-3 flex-grow">{food.description}</p>
        
        <div className="flex items-center gap-4 mb-3 text-xs text-gray-400">
          <span className="flex items-center gap-1"><FiClock /> {food.preparationTime}</span>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-white">₹{food.price}</span>
            {food.originalPrice && (
              <span className="text-xs text-gray-500 line-through">₹{food.originalPrice}</span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!food.isAvailable}
            className="w-8 h-8 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white transition-all transform active:scale-95 disabled:opacity-50 disabled:bg-gray-600 shadow-lg shadow-primary-500/30"
          >
            <FiPlus size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
