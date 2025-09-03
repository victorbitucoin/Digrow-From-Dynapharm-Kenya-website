import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { WHATSAPP_BASE_URL } from '../constants';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { theme } = useTheme();

  const handleAddToCart = () => {
    addToCart(product);
  };
  
  const themeClasses = product.type === 'green' 
    ? {
        bg: 'bg-green-600 hover:bg-green-700',
        text: 'text-green-700 dark:text-green-400',
        ring: 'focus:ring-green-500',
        border: 'hover:border-green-400',
      }
    : {
        bg: 'bg-red-600 hover:bg-red-700',
        text: 'text-red-700 dark:text-red-400',
        ring: 'focus:ring-red-500',
        border: 'hover:border-red-400',
      };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col group transition-all duration-300 border-2 border-transparent ${themeClasses.border}`}>
      <div className="relative">
        <img className="w-full h-56 object-contain p-2" src={product.imageUrl} alt={product.name} />
        <div className={`absolute top-0 right-0 m-2 px-2 py-1 text-sm font-semibold text-white rounded-full ${product.type === 'green' ? 'bg-green-500' : 'bg-red-500'}`}>
          {product.type === 'green' ? 'Grow Booster' : 'Flower & Fruit'}
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className={`text-xl font-bold ${themeClasses.text}`}>{product.name}</h3>
        <p className="text-gray-600 dark:text-gray-300 mt-2 flex-grow">{product.description}</p>
        <p className="mt-4 text-2xl font-black text-gray-900 dark:text-white">Ksh {product.price.toLocaleString()}</p>
      </div>
      <div className="p-4 bg-gray-50 dark:bg-gray-700/50 grid grid-cols-2 gap-3">
        <button 
          onClick={handleAddToCart}
          className={`col-span-1 py-2 px-4 rounded-lg font-semibold text-white transition-colors duration-200 ${themeClasses.bg} focus:outline-none focus:ring-2 focus:ring-offset-2 ${themeClasses.ring}`}
        >
          Add to Cart
        </button>
        <a 
          href={product.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`col-span-1 text-center py-2 px-4 rounded-lg font-semibold text-white transition-colors duration-200 bg-gray-700 hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500`}
        >
          Buy Now
        </a>
      </div>
       <div className="p-4 bg-gray-100 dark:bg-gray-700">
           <a
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent(`I want to purchase ${product.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full text-center py-2 px-4 rounded-lg font-semibold text-white transition-colors duration-200 ${themeClasses.bg} focus:outline-none focus:ring-2 focus:ring-offset-2 ${themeClasses.ring} flex items-center justify-center space-x-2`}
            >
               <span>Quick Order</span>
            </a>
        </div>
    </div>
  );
};

export default ProductCard;