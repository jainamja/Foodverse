import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiFilter, FiMapPin, FiClock } from 'react-icons/fi';
import { searchAPI } from '../api/endpoints';
import SearchRestaurantCard from '../components/ui/SearchRestaurantCard';
import Spinner from '../components/ui/Spinner';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const [filters, setFilters] = useState({
    isVeg: searchParams.get('isVeg') === 'true',
    rating: searchParams.get('rating') || '',
    sort: searchParams.get('sort') || 'relevance'
  });

  const [location, setLocation] = useState(null);
  
  const suggestionTimeoutRef = useRef(null);
  const searchInputRef = useRef(null);

  // Get user location for distance sorting
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.log('Geolocation denied or failed', err)
      );
    }
  }, []);

  // Fetch results when query or filters change
  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      fetchResults(q, filters, location);
      setQuery(q);
      setShowSuggestions(false);
    } else {
      setResults([]);
    }
  }, [searchParams, filters, location]);

  // Debounced Suggestions
  useEffect(() => {
    if (query.trim().length === 0) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    if (query === searchParams.get('q')) return;

    setShowSuggestions(true);
    setSuggestionsLoading(true);

    if (suggestionTimeoutRef.current) clearTimeout(suggestionTimeoutRef.current);

    suggestionTimeoutRef.current = setTimeout(async () => {
      try {
        const res = await searchAPI.getSuggestions(query);
        setSuggestions(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setSuggestionsLoading(false);
      }
    }, 300);

    return () => clearTimeout(suggestionTimeoutRef.current);
  }, [query]);

  const fetchResults = async (searchQuery, currentFilters, loc) => {
    setLoading(true);
    try {
      const params = { q: searchQuery, ...currentFilters };
      if (loc) {
        params.lat = loc.lat;
        params.lng = loc.lng;
      }
      
      const res = await searchAPI.search(params);
      setResults(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      updateParams({ q: query.trim() });
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion.text);
    setShowSuggestions(false);
    updateParams({ q: suggestion.text });
  };

  const updateParams = (newParams) => {
    const updated = new URLSearchParams(searchParams);
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) updated.set(key, value);
      else updated.delete(key);
    });
    setSearchParams(updated);
  };

  const clearSearch = () => {
    setQuery('');
    setSuggestions([]);
    setResults([]);
    setSearchParams(new URLSearchParams());
    searchInputRef.current?.focus();
  };

  return (
    <div className="pb-20 pt-4 max-w-5xl mx-auto">
      {/* Search Header */}
      <div className="sticky top-20 z-30 pt-4 pb-4 bg-[#0a0a0f]/95 backdrop-blur-xl mb-6">
        <form onSubmit={handleSearchSubmit} className="relative">
          <div className="relative flex items-center">
            <FiSearch className="absolute left-5 text-gray-400 text-xl" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim() && setShowSuggestions(true)}
              placeholder="Search for restaurants, cuisine or a dish..."
              className="w-full glass-input pl-14 pr-12 py-4 text-lg font-medium shadow-2xl rounded-2xl border-white/20 focus:border-primary-500 transition-colors"
              autoFocus
            />
            {query && (
              <button 
                type="button" 
                onClick={clearSearch}
                className="absolute right-5 text-gray-400 hover:text-white p-1"
              >
                <FiX size={20} />
              </button>
            )}
          </div>

          {/* Autocomplete Dropdown */}
          <AnimatePresence>
            {showSuggestions && suggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute w-full mt-2 glass border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[60vh] overflow-y-auto z-50"
              >
                {suggestionsLoading && <div className="p-4 text-center text-sm text-gray-400">Loading...</div>}
                {!suggestionsLoading && suggestions.map((s, i) => (
                  <button
                    key={`${s.type}-${s.id || i}`}
                    type="button"
                    onClick={() => handleSuggestionClick(s)}
                    className="w-full flex items-center gap-4 p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 text-left"
                  >
                    {s.image ? (
                      <img src={s.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-xl">
                        {s.type === 'category' ? '🍽️' : '🔍'}
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-white text-base">{s.text}</p>
                      <p className="text-xs text-gray-400 capitalize">
                        {s.type} {s.subtext && `• ${s.subtext}`}
                      </p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        {/* Filters */}
        {searchParams.get('q') && (
          <div className="flex gap-3 overflow-x-auto hide-scrollbar mt-6 pb-2">
            <button
              onClick={() => {
                const newVal = !filters.isVeg;
                setFilters(prev => ({ ...prev, isVeg: newVal }));
                updateParams({ isVeg: newVal ? 'true' : '' });
              }}
              className={`whitespace-nowrap px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                filters.isVeg ? 'bg-green-500 text-white border-green-500' : 'glass-btn-outline'
              }`}
            >
              Veg Only
            </button>
            <button
              onClick={() => {
                const newVal = filters.rating ? '' : '4';
                setFilters(prev => ({ ...prev, rating: newVal }));
                updateParams({ rating: newVal });
              }}
              className={`whitespace-nowrap px-5 py-2 rounded-xl text-sm font-medium transition-all ${
                filters.rating ? 'bg-primary-500 text-white border-primary-500' : 'glass-btn-outline'
              }`}
            >
              Rating 4.0+
            </button>
            
            <select 
              value={filters.sort}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, sort: e.target.value }));
                updateParams({ sort: e.target.value });
              }}
              className="glass-btn-outline px-5 py-2 rounded-xl text-sm font-medium outline-none appearance-none cursor-pointer bg-transparent"
            >
              <option value="relevance" className="bg-[#1a1a24]">Relevance</option>
              <option value="nearest" className="bg-[#1a1a24]">Nearest (Requires Location)</option>
              <option value="rating" className="bg-[#1a1a24]">Highest Rated</option>
              <option value="fastest" className="bg-[#1a1a24]">Fastest Delivery</option>
              <option value="price-low" className="bg-[#1a1a24]">Price (Low to High)</option>
            </select>
          </div>
        )}
      </div>

      {/* Results Section */}
      <div className="mt-8" onClick={() => setShowSuggestions(false)}>
        {!searchParams.get('q') ? (
          <div className="text-center py-20 opacity-50">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">Search FoodVerse</h2>
            <p>Find your favorite restaurants, cuisines, and dishes</p>
          </div>
        ) : loading ? (
          <Spinner />
        ) : results.length > 0 ? (
          <div>
            <h2 className="text-xl font-bold mb-6 text-gray-300">
              Found {results.length} results for "{searchParams.get('q')}"
            </h2>
            <div className="flex flex-col">
              {results.map((restaurant, index) => (
                <SearchRestaurantCard key={restaurant._id} restaurant={restaurant} delay={index * 0.05} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">😕</div>
            <h2 className="text-2xl font-bold mb-2">No results found</h2>
            <p className="text-gray-400">Try searching for something else</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
