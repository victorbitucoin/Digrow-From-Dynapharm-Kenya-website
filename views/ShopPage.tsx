
import React, { useState, useEffect } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Theme } from '../types';
import { useTheme } from '../context/ThemeContext';

interface ShopPageProps {
  initialFilter: Theme | 'all';
}

const ShopPage: React.FC<ShopPageProps> = ({ initialFilter }) => {
  const [filter, setFilter] = useState<Theme | 'all'>(initialFilter);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    // Sync theme with filter, unless filter is 'all'
    if (filter !== 'all') {
      setTheme(filter);
    }
  }, [filter, setTheme]);

  const filteredProducts = PRODUCTS.filter(product => {
    if (filter === 'all') return true;
    return product.type === filter;
  });

  const getButtonClasses = (buttonFilter: Theme | 'all') => {
    const isActive = filter === buttonFilter;
    if (isActive) {
      return theme === 'green'
        ? 'bg-green-600 text-white'
        : 'bg-red-600 text-white';
    }
    return 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600';
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">Our Products</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
            Choose the right D.I. Grow formula to meet your plant's specific needs.
          </p>
        </div>

        <div className="flex justify-center items-center mb-10 p-2 bg-gray-200 dark:bg-gray-800 rounded-full max-w-sm mx-auto">
          <button onClick={() => setFilter('all')} className={`w-1/3 py-2 rounded-full font-semibold transition-colors duration-300 ${getButtonClasses('all')}`}>
            All
          </button>
          <button onClick={() => setFilter('green')} className={`w-1/3 py-2 rounded-full font-semibold transition-colors duration-300 ${getButtonClasses('green')}`}>
            Green
          </button>
          <button onClick={() => setFilter('red')} className={`w-1/3 py-2 rounded-full font-semibold transition-colors duration-300 ${getButtonClasses('red')}`}>
            Red
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopPage;