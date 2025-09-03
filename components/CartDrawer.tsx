
import React from 'react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { STORE_SEARCH_URL } from '../constants';
import { XMarkIcon } from './icons/XMarkIcon';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { theme } = useTheme();

  const themeClasses = theme === 'green' 
    ? 'bg-green-600 hover:bg-green-700 focus:ring-green-500' 
    : 'bg-red-600 hover:bg-red-700 focus:ring-red-500';

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Your Cart</h2>
            <button onClick={onClose} className="p-2 rounded-full text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-grow flex items-center justify-center">
              <p className="text-gray-500 dark:text-gray-400 text-lg">Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto p-6">
              <ul className="space-y-6">
                {cartItems.map(item => (
                  <li key={item.id} className="flex items-start space-x-4">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-contain rounded-md bg-white p-1" />
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-800 dark:text-gray-100">{item.name}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Ksh {item.price.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                          className="w-16 text-center border rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 dark:text-white">Ksh {(item.price * item.quantity).toLocaleString()}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-sm text-red-500 hover:underline mt-2">Remove</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-6 border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-medium text-gray-600 dark:text-gray-300">Subtotal</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-white">Ksh {totalPrice.toLocaleString()}</span>
            </div>
            <a 
              href={STORE_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full text-center py-4 px-6 rounded-lg text-white font-semibold transition-colors duration-200 ${themeClasses} ${cartItems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={(e) => cartItems.length === 0 && e.preventDefault()}
            >
              Proceed to Checkout
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;