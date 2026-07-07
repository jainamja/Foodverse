import { createContext, useContext, useState, useEffect } from 'react';

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  // Load from localStorage or default to 'all'
  const [filterType, setFilterType] = useState(() => {
    return localStorage.getItem('foodverse_filter') || 'all';
  });

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('foodverse_filter', filterType);
  }, [filterType]);

  return (
    <FilterContext.Provider value={{ filterType, setFilterType }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  return useContext(FilterContext);
};
