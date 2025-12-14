import React, { useState, useEffect } from 'react';
import '../../styles/global.css';

export const SearchBar = ({ onSearch, frequentSearches }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        placeholder="Search products..."
      />
      {showSuggestions && (
        <div className="search-suggestions">
          <div className="suggestions-title">Часто ищут:</div>
          {frequentSearches.map((search, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => setQuery(search)}
            >
              {search}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
