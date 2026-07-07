import { useState, useEffect } from 'react';
import { foodAPI } from '../api/endpoints';
import FoodCard from '../components/ui/FoodCard';
import Spinner from '../components/ui/Spinner';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';
import VegNonVegToggle from '../components/ui/VegNonVegToggle';
import { useFilter } from '../context/FilterContext';

const Foods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Filters & Sorting Local State
  const { filterType } = useFilter(); // Veg/NonVeg from context
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState(''); // 'price-low', 'price-high', 'rating', 'newest'
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'Pizza', 'Burger', 'Pasta', 'Biryani', 'Chicken', 
    'Curry', 'Sushi', 'Tacos', 'Snacks', 'Desserts', 'Beverages'
  ];

  const fetchFoods = async (pageNum = 1) => {
    setLoading(true);
    try {
      const params = {
        page: pageNum,
        limit: 12,
        type: filterType === 'all' ? undefined : filterType,
      };
      
      if (category) params.category = category;
      if (sort) params.sort = sort;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const res = await foodAPI.getAll(params);
      setFoods(res.data.data);
      setTotalPages(res.data.pages);
      setPage(res.data.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Refetch when filters or page changes
  useEffect(() => {
    fetchFoods(1);
  }, [category, filterType, sort]);
  
  // Custom fetch on price apply
  const handleApplyPrice = () => {
    fetchFoods(1);
  };

  const handleClearFilters = () => {
    setCategory('');
    setSort('');
    setMinPrice('');
    setMaxPrice('');
    // Notice: We don't clear global filterType (Veg/NonVeg) here as it's global
  };

  return (
    <div className="pt-28 pb-20 container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Foods</h1>
          <p className="text-gray-400">Discover thousands of delicious dishes from top restaurants.</p>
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
              {(category || sort || minPrice || maxPrice) && (
                <button onClick={handleClearFilters} className="text-sm text-red-400 hover:text-red-300">Clear</button>
              )}
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-bold mb-3 text-gray-300">Category</h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setCategory('')}
                  className={`text-left px-3 py-2 rounded-lg transition-colors text-sm ${!category ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5 text-gray-400'}`}
                >
                  All Categories
                </button>
                {categories.map(c => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`text-left px-3 py-2 rounded-lg transition-colors text-sm ${category === c ? 'bg-primary-500/20 text-primary-400' : 'hover:bg-white/5 text-gray-400'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-bold mb-3 text-gray-300">Price Range (₹)</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-primary-500 focus:outline-none"
                />
              </div>
              <button 
                onClick={handleApplyPrice}
                className="w-full mt-3 glass-btn-outline py-2 text-sm"
              >
                Apply Price
              </button>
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
                <option value="price-low" className="bg-[#161821]">Price: Low to High</option>
                <option value="price-high" className="bg-[#161821]">Price: High to Low</option>
                <option value="rating" className="bg-[#161821]">Highest Rated</option>
                <option value="newest" className="bg-[#161821]">Newest Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          {loading && page === 1 ? (
            <div className="flex justify-center items-center h-64"><Spinner /></div>
          ) : foods.length > 0 ? (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {foods.map((food, index) => (
                  <FoodCard key={food._id} food={food} delay={index * 0.05} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-12 gap-2">
                  <button
                    disabled={page === 1}
                    onClick={() => { setPage(page - 1); fetchFoods(page - 1); window.scrollTo(0, 0); }}
                    className="glass-btn px-4 py-2 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      // Logic to show pages around current page
                      let p = i + 1;
                      if (totalPages > 5 && page > 3) {
                        p = page - 2 + i;
                        if (p > totalPages) p = totalPages - (4 - i);
                      }
                      return (
                        <button
                          key={p}
                          onClick={() => { setPage(p); fetchFoods(p); window.scrollTo(0, 0); }}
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
                    onClick={() => { setPage(page + 1); fetchFoods(page + 1); window.scrollTo(0, 0); }}
                    className="glass-btn px-4 py-2 disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="glass-card p-12 text-center rounded-3xl">
              <div className="text-6xl mb-4 opacity-50">🍽️</div>
              <h3 className="text-2xl font-bold mb-2">No foods found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters or search criteria.</p>
              <button onClick={handleClearFilters} className="glass-btn px-8">Clear All Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Foods;
