import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiShoppingBag, FiUser, FiLogOut, FiMenu, FiSearch, FiHeart, FiMapPin } from 'react-icons/fi';
import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import NavbarSearch from '../ui/NavbarSearch';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // Blur navbar after scrolling past 50px
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
    // Hide navbar on scroll down, show on scroll up
    if (latest > 150 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 w-full z-40 transition-colors duration-300 ${
        isScrolled ? 'bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl">FV</span>
            </div>
            <span className="text-2xl font-bold gradient-text hidden lg:block">FoodVerse</span>
          </Link>

          {/* Links (Desktop) */}
          <div className="hidden xl:flex items-center gap-6 font-medium text-sm">
            <Link to="/" className="text-gray-300 hover:text-primary-400 hover:-translate-y-0.5 inline-block transition-all duration-300 transform-gpu">Home</Link>
            <Link to="/foods" className="text-gray-300 hover:text-primary-400 hover:-translate-y-0.5 inline-block transition-all duration-300 transform-gpu">Foods</Link>
            <Link to="/restaurants" className="text-gray-300 hover:text-primary-400 hover:-translate-y-0.5 inline-block transition-all duration-300 transform-gpu">Restaurants</Link>
          </div>

          {/* Smart Search */}
          <NavbarSearch />

          {/* Right Actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
            {/* Mobile Search Icon */}
            <Link to="/search" className="md:hidden text-gray-300 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 transform-gpu p-2">
              <FiSearch size={22} />
            </Link>

            {isAuthenticated ? (
              <>
                {/* Favorites */}
                <Link to="/favorites" className="hidden sm:block text-gray-300 hover:text-red-400 hover:scale-110 active:scale-95 transition-all duration-300 transform-gpu p-2">
                  <FiHeart size={22} />
                </Link>

                {/* Cart */}
                <Link to="/cart" className="relative p-2 text-gray-300 hover:text-primary-400 hover:scale-110 active:scale-95 transition-all duration-300 transform-gpu">
                  <FiShoppingBag size={24} />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-primary-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-[#0a0a0f]">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* Profile Dropdown */}
                <div className="relative group hidden sm:block">
                  <Link to="/profile" className="flex items-center gap-2">
                    <img src={user?.avatar || 'https://ui-avatars.com/api/?name=User'} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-primary-500/50 hover:border-primary-400 transition-colors object-cover" />
                  </Link>
                  <div className="absolute right-0 mt-2 w-48 bg-[#161821] border border-white/10 rounded-xl hidden group-hover:block transition-all shadow-2xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-white/10 mb-2">
                      <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user?.email}</p>
                    </div>
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">Profile</Link>
                    <Link to="/orders" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">My Orders</Link>
                    <Link to="/favorites" className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5">Favorites</Link>
                    {user?.role === 'admin' && (
                      <Link to="/admin" className="block px-4 py-2 text-sm text-primary-400 hover:text-primary-300 hover:bg-white/5">Admin Dashboard</Link>
                    )}
                    <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 flex items-center gap-2 mt-2 border-t border-white/10 pt-2">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link to="/login" className="text-gray-300 hover:text-white text-sm font-medium transition-colors px-4 py-2">Login</Link>
                <Link to="/register" className="glass-btn px-5 py-2 text-sm">Sign Up</Link>
              </div>
            )}
            
            {/* Hamburger Menu (Mobile) */}
            <button className="sm:hidden text-gray-300 p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <FiMenu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sm:hidden bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-2"
        >
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">Home</Link>
          <Link to="/foods" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">Foods</Link>
          <Link to="/restaurants" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">Restaurants</Link>
          <Link to="/favorites" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">Favorites</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">My Orders</Link>
              <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 hover:text-primary-400 font-medium">Profile</Link>
              <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 text-left font-medium">Logout</button>
            </>
          ) : (
            <div className="flex flex-col gap-2 mt-2 pt-2 border-t border-white/10">
              <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg text-gray-300 hover:bg-white/5 font-medium text-center border border-white/10">Login</Link>
              <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 rounded-lg bg-primary-500 text-white font-medium text-center hover:bg-primary-600">Sign Up</Link>
            </div>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
