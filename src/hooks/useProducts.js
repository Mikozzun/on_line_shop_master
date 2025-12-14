import { useState } from 'react';
import { getMainProducts, getFilteredProducts } from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchProducts = async (params) => {
    setLoading(true);
    setError(null);
    try {
      const newProducts = params 
        ? await getFilteredProducts(params)
        : await getMainProducts();
      
      if (params?.page && params.page > 1) {
        setProducts(prev => [...prev, ...newProducts]);
      } else {
        setProducts(newProducts);
      }
      
      setHasMore(newProducts.length === (params?.per_page || 50));
    } catch (err) {
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  return { products, loading, error, hasMore, fetchProducts };
};
