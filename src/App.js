// src/App.js
import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout/Layout';
import { FilterPanel } from './components/FilterPanel/FilterPanel';
import { ProductCard } from './components/ProductCard/ProductCard';
import { SearchBar } from './components/SearchBar/SearchBar';
import { useProducts } from './hooks/useProducts';
import './styles/global.css';

const App = () => {
  const { products, loading, error, hasMore, fetchProducts } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    priceRange: { min: '', max: '' },
    category: ''
  });

  const frequentSearches = [
    "iPhone",
    "Samsung",
    "Xiaomi",
    "MacBook",
    "iPad"
  ];

  const categories = [
    "Electronics",
    "Clothing",
    "Home & Garden",
    "Sports",
    "Books"
  ];

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    setPage(1);
    fetchProducts({ 
      search: query, 
      page: 1,
      ...filters
    });
  }, [fetchProducts, filters]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
    setPage(1);
    fetchProducts({
      search: searchQuery,
      page: 1,
      ...newFilters
    });
  }, [fetchProducts, searchQuery]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchProducts({ 
        search: searchQuery,
        page: nextPage,
        ...filters
      });
    }
  }, [loading, hasMore, page, searchQuery, filters, fetchProducts]);

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Layout>
      <div className="app-content">
        <div className="sidebar">
          <FilterPanel 
            onFilterChange={handleFilterChange}
            categories={categories}
          />
        </div>
        
        <div className="main-content">
          <SearchBar onSearch={handleSearch} frequentSearches={frequentSearches} />
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {loading && <div className="loading">Loading...</div>}
          
          {!loading && hasMore && (
            <button className="load-more" onClick={loadMore}>
              Load More
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;
