
import React from 'react';
import { WhatsAppCTA } from '../components/WhatsAppCTA';
import { useTheme } from '../context/ThemeContext';

const ContactPage: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-900 py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl">Get in Touch</h1>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300">
            The best way to reach us for orders, questions, or support is through WhatsApp. We're ready to assist you!
          </p>

          <div className="mt-12">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Contact us on WhatsApp</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-300">Click the button below to start a chat with our team. We typically respond within a few hours.</p>
              <div className="mt-6">
                <WhatsAppCTA />
              </div>
            </div>
          </div>
          
          <div className="mt-16 border-t dark:border-gray-700 pt-10">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">Why WhatsApp?</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-300">
                  It allows us to provide you with quick, direct, and personal support for all your farming needs.
              </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;