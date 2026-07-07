import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiClock, FiX, FiTrendingUp } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { searchAPI } from '../../api/endpoints';

const NavbarSearch = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // Load recent searches
  useEffect(() => {
    const saved = localStorage.getItem('foodverse_recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Handle outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced Search API call
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await searchAPI.getSuggestions(query);
        setSuggestions(res.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [query]);

  const saveRecentSearch = (term) => {
    if (!term.trim()) return;
    const current = [...recentSearches];
    const filtered = current.filter(item => item.toLowerCase() !== term.toLowerCase());
    const updated = [term, ...filtered].slice(0, 5); // Keep top 5
    setRecentSearches(updated);
    localStorage.setItem('foodverse_recent_searches', JSON.stringify(updated));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      saveRecentSearch(query);
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setIsFocused(false);
      setQuery('');
    }
  };

  const handleSuggestionClick = (suggestion) => {
    saveRecentSearch(suggestion.text);
    setIsFocused(false);
    setQuery('');
    
    if (suggestion.type === 'restaurant') {
      navigate(`/restaurant/${suggestion.id}`);
    } else if (suggestion.type === 'food') {
      // Navigate to search page with exact food query
      navigate(`/search?q=${encodeURIComponent(suggestion.text)}&highlight=${suggestion.id}`);
    } else {
      navigate(`/search?q=${encodeURIComponent(suggestion.text)}`);
    }
  };

  const removeRecent = (term, e) => {
    e.stopPropagation();
    const updated = recentSearches.filter(item => item !== term);
    setRecentSearches(updated);
    localStorage.setItem('foodverse_recent_searches', JSON.stringify(updated));
  };

  return (
    <div className="relative flex-grow max-w-xl hidden md:block" ref={wrapperRef}>
      <form onSubmit={handleSearch} className="relative w-full z-50">
        <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" />
        <input
          type="text"
          placeholder="Search for restaurants, cuisine, or a dish"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          className={`w-full bg-white/10 backdrop-blur-md border ${
            isFocused ? 'border-primary-500 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-white/10'
          } rounded-full py-2.5 pl-11 pr-10 text-white placeholder-gray-400 focus:outline-none transition-all`}
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
          >
            <FiX />
          </button>
        )}
      </form>

      {/* Dropdown Overlay */}
      {isFocused && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#0f1016]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
          
          {/* Loading State */}
          {loading && query.trim() && (
            <div className="p-4 text-center text-sm text-gray-400">Loading suggestions...</div>
          )}

          {/* Search Suggestions */}
          {!loading && query.trim() && suggestions.length > 0 && (
            <div className="py-2">
              {suggestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(item)}
                  className="w-full text-left px-4 py-3 hover:bg-white/5 flex items-center gap-4 transition-colors"
                >
                  {item.image ? (
                    <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                      <FiSearch />
                    </div>
                  )}
                  <div className="flex-grow min-w-0">
                    <div className="text-white font-medium truncate">{item.text}</div>
                    <div className="text-xs text-gray-400 capitalize">{item.type} {item.subtext && `• ${item.subtext}`}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {!loading && query.trim() && suggestions.length === 0 && (
            <div className="p-4 text-center text-sm text-gray-400">
              No results found for "{query}"
            </div>
          )}

          {/* Recent Searches */}
          {!query.trim() && recentSearches.length > 0 && (
            <div className="py-2 border-b border-white/10">
              <h4 className="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider">Recent Searches</h4>
              {recentSearches.map((term, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setQuery(term);
                    navigate(`/search?q=${encodeURIComponent(term)}`);
                    setIsFocused(false);
                  }}
                  className="w-full text-left px-4 py-2.5 hover:bg-white/5 flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3 text-gray-300">
                    <FiClock className="text-gray-500" />
                    <span>{term}</span>
                  </div>
                  <button
                    onClick={(e) => removeRecent(term, e)}
                    className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <FiX size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Trending */}
          {!query.trim() && (
            <div className="py-2">
              <h4 className="px-4 py-2 text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                <FiTrendingUp /> Trending Now
              </h4>
              <div className="flex flex-wrap gap-2 px-4 py-2">
                {['Pizza', 'Burger', 'Biryani', 'Sushi', 'Dhokla', 'Pasta'].map((trend) => (
                  <button
                    key={trend}
                    onClick={() => {
                      saveRecentSearch(trend);
                      navigate(`/search?q=${encodeURIComponent(trend)}`);
                      setIsFocused(false);
                    }}
                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {trend}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarSearch;
