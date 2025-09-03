
import React from 'react';
import { STORE_SEARCH_URL } from '../constants';
import { WhatsAppCTA } from './WhatsAppCTA';
import { useTheme } from '../context/ThemeContext';

const Footer: React.FC = () => {
    const { theme } = useTheme();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-100 dark:bg-black border-t dark:border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">Ready to boost your harvest?</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
                    Contact us directly for bulk orders or any questions you might have about the D.I. Grow product line. We're here to help you succeed.
                </p>
                <div className="mb-8">
                    <WhatsAppCTA />
                </div>

                <div className="border-t dark:border-gray-700 pt-8 mt-8">
                    <p className="text-gray-500 dark:text-gray-400">
                        &copy; {currentYear} Di Grow International. All Rights Reserved.
                    </p>
                    <a
                        href={STORE_SEARCH_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`mt-2 inline-block font-semibold transition-colors duration-200 ${theme === 'green' ? 'text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300' : 'text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300'}`}
                    >
                        Visit our Official Store
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;