import { useState, useEffect } from 'react';
import { restaurantAPI } from '../api/endpoints';
import RestaurantCard from '../components/ui/RestaurantCard';
import Spinner from '../components/ui/Spinner';
import { FiFilter, FiSearch } from 'react-icons/fi';
import VegNonVegToggle from '../components/ui/VegNonVegToggle';
import { useFilter } from '../context/FilterContext';

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Filters
  const { filterType } = useFilter(); // Veg/NonVeg
  const [cuisineFilter, setCuisineFilter] = useState('');
  const [sort, setSort] = useState(''); // 'rating', 'delivery-time', 'newest'
  const [isActive, setIsActive] = useState(false); // Open Now
  
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState('');

  const cuisines = [
    'Indian', 'Italian', 'Chinese', 'Japanese', 'Mexican', 
    'American', 'Thai', 'Mediterranean', 'Healthy', 'Desserts'
  ];

  const fetchRestaurants = async (pageNum = 1) => {
    setLoading(true);
    try {
      const params = {
        page: pageNum,
        limit: 12,
        type: filterType === 'all' ? undefined : filterType,
      };
      
      if (search) params.search = search;
      if (cuisineFilter) params.cuisine = cuisineFilter;
      if (sort) params.sort = sort;
      if (isActive) params.isActive = true;

      const res = await restaurantAPI.getAll(params);
      setRestaurants(res.data.data);
      setTotalPages(res.data.pages);
      setPage(res.data.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants(1);
  }, [cuisineFilter, filterType, sort, isActive]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchRestaurants(1);
  };

  const handleClearFilters = () => {
    setCuisineFilter('');
    setSort('');
    setIsActive(false);
    setSearch('');
  };

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Restaurants</h1>
          <p className="text-gray-400">Find the best food in your city</p>
        </div>
        <VegNonVegToggle />
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden glass-btn w-full flex items-center justify-center gap-2 mb-4"
        >
          <FiFilter /> {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>

        {/* Filters Sidebar */}
        <div className={`lg:w-1/4 flex-shrink-0 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="glass-card p-6 rounded-2xl sticky top-28">
            <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold flex items-center gap-2"><FiFilter /> Filters</h2>
              {(cuisineFilter || sort || isActive || search) && (
                <button onClick={handleClearFilters} className="text-sm text-red-400 hover:text-red-300">Clear</button>
              )}
            </div>

            {/* Quick Search */}
            <form onSubmit={handleSearch} className="mb-6 relative">
              <input
                type="text"
                placeholder="Search restaurants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-3 pr-10 text-sm text-white focus:border-primary-500 focus:outline-none"
              />
              <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white">
                <FiSearch />
              </button>
            </form>

            {/* Open Now Toggle */}
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-bold text-gray-300">Open Now</h3>
              <button
                onClick={() => setIsActive(!isActive)}
                className={`w-12 h-6 rounded-full transition-colors relative ${isActive ? 'bg-green-500' : 'bg-gray-600'}`}
              >
                <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${isActive ? 'transform translate-x-6' : ''}`} />
              </button>
            </div>

            {/* Cuisines */}
            <div className="mb-6">
              <h3 className="font-bold mb-3 text-gray-300">Cuisines</h3>
              <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                <button
                  onClick={() => setCuisineFilter('')}
                  className={`text-left px-3 py-2 rounded-lg transition-colors text-sm ${!cuisineFilter ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5 text-gray-400'}`}
                >
                  All Cuisines
                </button>
                {cuisines.map(cuisine => (
                  <button
                    key={cuisine}
                    onClick={() => setCuisineFilter(cuisine)}
                    className={`text-left px-3 py-2 rounded-lg transition-colors text-sm ${cuisineFilter === cuisine ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5 text-gray-400'}`}
                  >
                    {cuisine}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div>
              <h3 className="font-bold mb-3 text-gray-300">Sort By</h3>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white focus:border-primary-500 focus:outline-none appearance-none"
              >
                <option value="" className="bg-[#161821]">Relevance</option>
                <option value="rating" className="bg-[#161821]">Rating (High to Low)</option>
                <option value="delivery-time" className="bg-[#161821]">Delivery Time</option>
                <option value="newest" className="bg-[#161821]">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          {loading && page === 1 ? (
            <div className="flex justify-center items-center h-64"><Spinner /></div>
          ) : restaurants.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((restaurant, index) => (
                  <RestaurantCard key={restaurant._id} restaurant={restaurant} delay={index * 0.05} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-12 gap-2">
                  <button
                    disabled={page === 1}
                    onClick={() => { setPage(page - 1); fetchRestaurants(page - 1); window.scrollTo(0, 0); }}
                    className="glass-btn px-4 py-2 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let p = i + 1;
                      if (totalPages > 5 && page > 3) {
                        p = page - 2 + i;
                        if (p > totalPages) p = totalPages - (4 - i);
                      }
                      return (
                        <button
                          key={p}
                          onClick={() => { setPage(p); fetchRestaurants(p); window.scrollTo(0, 0); }}
                          className={`w-10 h-10 rounded-xl font-bold transition-colors ${
                            page === p ? 'bg-primary-500 text-white' : 'glass-btn-outline'
                          }`}
                        >
                          {p}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    disabled={page === totalPages}
                    onClick={() => { setPage(page + 1); fetchRestaurants(page + 1); window.scrollTo(0, 0); }}
                    className="glass-btn px-4 py-2 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="glass-card p-12 text-center rounded-3xl">
              <div className="text-6xl mb-4 opacity-50">🏪</div>
              <h3 className="text-2xl font-bold mb-2">No restaurants found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters or search criteria.</p>
              <button onClick={handleClearFilters} className="glass-btn px-8">Clear All Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Restaurants;
