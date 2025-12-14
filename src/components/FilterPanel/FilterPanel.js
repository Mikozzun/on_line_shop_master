import React, { useState } from 'react';
import '../../styles/global.css';

export const FilterPanel = ({ onFilterChange, categories }) => {
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [selectedCategory, setSelectedCategory] = useState('');

  const handlePriceChange = (type, value) => {
    const newPriceRange = { ...priceRange, [type]: value };
    setPriceRange(newPriceRange);
    onFilterChange({
      priceRange: newPriceRange,
      category: selectedCategory
    });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({
      priceRange,
      category
    });
  };

  return (
    <div className="filter-panel">
      <div className="filter-section">
        <h3>Price Range</h3>
        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => handlePriceChange('min', e.target.value)}
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => handlePriceChange('max', e.target.value)}
          />
        </div>
      </div>

      <div className="filter-section">
        <h3>Categories</h3>
        <div className="category-list">
          {categories.map((category) => (
            <label key={category} className="category-item">
              <input
                type="radio"
                name="category"
                value={category}
                checked={selectedCategory === category}
                onChange={() => handleCategoryChange(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>

      <button 
        className="clear-filters"
        onClick={() => {
          setPriceRange({ min: '', max: '' });
          setSelectedCategory('');
          onFilterChange({ priceRange: { min: '', max: '' }, category: '' });
        }}
      >
        Clear Filters
      </button>
    </div>
  );
};
