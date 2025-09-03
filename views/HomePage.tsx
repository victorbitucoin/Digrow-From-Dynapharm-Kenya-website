
import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Page, Theme } from '../types';

interface HomePageProps {
  setPage: (page: Page) => void;
  setShopFilter: (theme: Theme) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setPage, setShopFilter }) => {
  const { theme, setTheme } = useTheme();

  const handleShopRedirect = (filterTheme: Theme) => {
    setTheme(filterTheme);
    setShopFilter(filterTheme);
    setPage('shop');
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section 
        className="relative py-20 sm:py-32 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1597916817170-8f43b85354e6?auto=format&fit=crop&w=1920&q=80')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 dark:bg-opacity-60"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight">
            Unlock Your Plant's Potential
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-gray-200">
            D.I. Grow is a premium liquid organic fertilizer designed to nourish your plants at every stage of growth, ensuring healthier crops and abundant yields.
          </p>
          <div className="mt-10">
            <button
              onClick={() => setPage('shop')}
              className={`px-10 py-4 text-lg font-semibold text-white rounded-full shadow-lg transition-transform transform hover:scale-105 ${theme === 'green' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
            >
              Explore Products
            </button>
          </div>
        </div>
      </section>

      {/* Product Lines Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* DI Grow Green Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8 lg:p-12 text-center">
                <div className="inline-block bg-green-100 dark:bg-green-900/50 p-4 rounded-full">
                  <img src="https://images.unsplash.com/photo-1525923223162-9e38e833b5c1?auto=format&fit=crop&w=64&h=64&q=80" alt="Green Leaf" className="w-16 h-16 rounded-full object-cover" />
                </div>
                <h2 className="mt-6 text-3xl font-bold text-green-800 dark:text-green-400">D.I. Grow Green</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                  The perfect formula for the vegetative phase. Promotes lush, vigorous growth in leaves and stems for all types of plants.
                </p>
                <button
                  onClick={() => handleShopRedirect('green')}
                  className="mt-8 px-8 py-3 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors"
                >
                  Shop Green Series
                </button>
              </div>
            </div>

            {/* DI Grow Red Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
              <div className="p-8 lg:p-12 text-center">
                <div className="inline-block bg-red-100 dark:bg-red-900/50 p-4 rounded-full">
                   <img src="https://images.unsplash.com/photo-1596205244380-4c3a81b7e42b?auto=format&fit=crop&w=64&h=64&q=80" alt="Red Flower" className="w-16 h-16 rounded-full object-cover" />
                </div>
                <h2 className="mt-6 text-3xl font-bold text-red-800 dark:text-red-400">D.I. Grow Red</h2>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                  An essential enhancer for flowering and fruiting. Encourages vibrant blooms and bountiful harvests for vegetables, fruits, and ornamentals.
                </p>
                <button
                  onClick={() => handleShopRedirect('red')}
                  className="mt-8 px-8 py-3 font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors"
                >
                  Shop Red Series
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
