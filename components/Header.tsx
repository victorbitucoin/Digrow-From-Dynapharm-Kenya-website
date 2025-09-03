
import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { ShoppingCartIcon } from './icons/ShoppingCartIcon';
import { LeafIcon } from './icons/LeafIcon';
import { FireIcon } from './icons/FireIcon';
import { FarmerIcon } from './icons/FarmerIcon';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { Page } from '../types';
import { WHATSAPP_NUMBER, WHATSAPP_BASE_URL } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface HeaderProps {
  page: Page;
  setPage: (page: Page) => void;
  toggleCart: () => void;
}

const Header: React.FC<HeaderProps> = ({ page, setPage, toggleCart }) => {
  const { theme, setTheme, colorScheme, setColorScheme } = useTheme();
  const { cartCount } = useCart();
  const [isGuidesOpen, setIsGuidesOpen] = useState(false);
  const guidesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (guidesRef.current && !guidesRef.current.contains(event.target as Node)) {
        setIsGuidesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeLinkClasses = theme === 'green' ? 'text-green-600 dark:text-green-400 font-bold' : 'text-red-600 dark:text-red-400 font-bold';
  const inactiveLinkClasses = 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white';
  const dropdownLinkClasses = 'w-full text-left px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700';

  const navLinks: { page: Page, label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'shop', label: 'Shop' },
    { page: 'faq', label: 'FAQ' },
    { page: 'chatbot', label: 'Chatbot' }
  ];
  
  const guideLinks: { page: Page, label: string }[] = [
      { page: 'about', label: 'About D.I. Grow' },
      { page: 'crop-guides', label: 'Crop Application' },
      { page: 'livestock-guides', label: 'Livestock & Fisheries' },
      { page: 'advanced-methods', label: 'Advanced Methods' },
  ];
  
  const handleGuideLinkClick = (page: Page) => {
    setPage(page);
    setIsGuidesOpen(false);
  };

  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <button onClick={() => setPage('home')} className="flex items-center space-x-3">
              <FarmerIcon className={`h-12 w-12 ${theme === 'green' ? 'text-green-600' : 'text-red-600'}`} />
              <span className="text-xl font-bold text-gray-800 dark:text-gray-100 hidden sm:inline">Di Grow</span>
            </button>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((nav) => (
              <button key={nav.page} onClick={() => setPage(nav.page)} className={`text-lg transition-colors duration-200 ${page === nav.page ? activeLinkClasses : inactiveLinkClasses}`}>
                {nav.label}
              </button>
            ))}
             <div className="relative" ref={guidesRef}>
                <button
                    onClick={() => setIsGuidesOpen(!isGuidesOpen)}
                    className={`text-lg transition-colors duration-200 flex items-center space-x-1 ${['about', 'crop-guides', 'livestock-guides', 'advanced-methods'].includes(page) ? activeLinkClasses : inactiveLinkClasses}`}
                >
                    <span>Guides</span>
                    <ChevronDownIcon className={`h-4 w-4 transition-transform ${isGuidesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isGuidesOpen && (
                    <div className="absolute top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 z-50 ring-1 ring-black ring-opacity-5">
                    {guideLinks.map((link) => (
                        <button
                        key={link.page}
                        onClick={() => handleGuideLinkClick(link.page)}
                        className={`${dropdownLinkClasses} ${page === link.page ? 'font-bold' : ''}`}
                        >
                        {link.label}
                        </button>
                    ))}
                    </div>
                )}
            </div>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
             <a 
                href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hello Di Grow team!")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
                <WhatsAppIcon className="h-5 w-5 text-green-500" />
                <span>{WHATSAPP_NUMBER}</span>
            </a>

            <button onClick={() => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              {colorScheme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
            </button>

            <div className="flex items-center p-1 bg-gray-200 dark:bg-gray-700 rounded-full">
              <button onClick={() => setTheme('green')} className={`p-2 rounded-full transition-colors duration-300 ${theme === 'green' ? 'bg-white dark:bg-gray-900 shadow' : ''}`}>
                <LeafIcon className={`h-5 w-5 ${theme === 'green' ? 'text-green-600' : 'text-gray-500'}`} />
              </button>
              <button onClick={() => setTheme('red')} className={`p-2 rounded-full transition-colors duration-300 ${theme === 'red' ? 'bg-white dark:bg-gray-900 shadow' : ''}`}>
                <FireIcon className={`h-5 w-5 ${theme === 'red' ? 'text-red-600' : 'text-gray-500'}`} />
              </button>
            </div>

            <button onClick={toggleCart} className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              <ShoppingCartIcon className="h-8 w-8" />
              {cartCount > 0 && (
                <span className={`absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full ${theme === 'green' ? 'bg-green-600' : 'bg-red-600'}`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
