
import React from 'react';
import { WHATSAPP_BASE_URL, WHATSAPP_MESSAGE_DEFAULT } from '../constants';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { useTheme } from '../context/ThemeContext';

interface WhatsAppCTAProps {
  productName?: string;
  isFloating?: boolean;
}

export const WhatsAppCTA: React.FC<WhatsAppCTAProps> = ({ productName, isFloating = false }) => {
  const { theme } = useTheme();
  
  const message = productName
    ? `i want to purchase ${productName}`
    : WHATSAPP_MESSAGE_DEFAULT;
  const encodedMessage = encodeURIComponent(message);
  const href = `${WHATSAPP_BASE_URL}?text=${encodedMessage}`;
  
  const baseClasses = "flex items-center justify-center space-x-3 font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2";
  const themeClasses = theme === 'green' 
    ? 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500' 
    : 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500';

  if (isFloating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${themeClasses} fixed bottom-6 right-6 w-16 h-16 z-30`}
        aria-label="Contact us on WhatsApp"
      >
        <WhatsAppIcon className="w-8 h-8" />
      </a>
    );
  }
  
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${themeClasses} px-8 py-4 text-lg`}
    >
      <WhatsAppIcon className="w-6 h-6" />
      <span>Order on WhatsApp</span>
    </a>
  );
};
