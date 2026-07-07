import { motion } from 'framer-motion';
import { useFilter } from '../../context/FilterContext';

const VegNonVegToggle = () => {
  const { filterType, setFilterType } = useFilter();

  const options = [
    { 
      id: 'all', 
      label: 'All', 
      icon: '🌍', 
      activeGradient: 'bg-gradient-to-r from-cyan-400 to-blue-500', 
      glow: 'shadow-[0_0_15px_rgba(34,211,238,0.6)]' 
    },
    { 
      id: 'veg', 
      label: 'Veg', 
      icon: '🟢', 
      activeGradient: 'bg-gradient-to-r from-green-400 to-emerald-600', 
      glow: 'shadow-[0_0_15px_rgba(52,211,153,0.6)]' 
    },
    { 
      id: 'egg', 
      label: 'Egg', 
      icon: '🥚', 
      activeGradient: 'bg-gradient-to-r from-yellow-400 to-amber-500', 
      glow: 'shadow-[0_0_15px_rgba(251,191,36,0.6)]' 
    },
    { 
      id: 'nonveg', 
      label: 'Non-Veg', 
      icon: '🔴', 
      activeGradient: 'bg-gradient-to-r from-red-500 to-rose-600', 
      glow: 'shadow-[0_0_15px_rgba(244,63,94,0.6)]' 
    }
  ];

  return (
    <div className="w-full flex justify-center mb-8">
      <div 
        className="flex overflow-x-auto items-center p-1.5 rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/10 shadow-2xl gap-1 sm:gap-2 max-w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {options.map((option) => {
          const isActive = filterType === option.id;
          
          return (
            <motion.button
              key={option.id}
              onClick={() => setFilterType(option.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative flex items-center justify-center gap-2 px-5 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-bold rounded-full transition-all duration-300 z-10 flex-shrink-0 cursor-pointer ${
                isActive 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {/* Active Background Pill */}
              {isActive && (
                <motion.div
                  layoutId="activeFilterBg"
                  className={`absolute inset-0 rounded-full ${option.activeGradient} ${option.glow} z-[-1]`}
                  initial={false}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 400, 
                    damping: 25,
                    mass: 0.8
                  }}
                />
              )}
              
              {/* Icon with hover animation */}
              <motion.span 
                className="text-lg sm:text-xl drop-shadow-sm"
                whileHover={!isActive ? { scale: 1.2, rotate: [0, -10, 10, 0] } : {}}
                transition={{ duration: 0.3 }}
              >
                {option.icon}
              </motion.span>

              {/* Label */}
              <span className="tracking-wide">{option.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default VegNonVegToggle;
