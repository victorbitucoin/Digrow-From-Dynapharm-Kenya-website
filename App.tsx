
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './views/HomePage';
import ShopPage from './views/ShopPage';
import AboutPage from './views/AboutPage';
import FaqPage from './views/FaqPage';
import ContactPage from './views/ContactPage';
import CropGuidesPage from './views/CropGuidesPage';
import LivestockGuidePage from './views/LivestockGuidePage';
import AdvancedMethodsPage from './views/AdvancedMethodsPage';
import CartDrawer from './components/CartDrawer';
import Chatbot from './components/Chatbot';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { Page, Theme } from './types';

function App() {
  const params = new URLSearchParams(window.location.search);
  const isEmbeddedView = params.get('embed') === 'true';

  if (isEmbeddedView) {
    return (
      <ThemeProvider>
        <CartProvider>
          <Chatbot isEmbedded={true} />
        </CartProvider>
      </ThemeProvider>
    );
  }

  const [page, setPage] = useState<Page>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [shopFilter, setShopFilter] = useState<Theme | 'all'>('all');

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage setPage={setPage} setShopFilter={setShopFilter} />;
      case 'shop':
        return <ShopPage initialFilter={shopFilter} />;
      case 'about':
        return <AboutPage setPage={setPage} />;
      case 'faq':
        return <FaqPage />;
      case 'contact':
        return <ContactPage />;
      case 'chatbot':
        return <Chatbot />;
      case 'crop-guides':
        return <CropGuidesPage />;
      case 'livestock-guides':
        return <LivestockGuidePage />;
      case 'advanced-methods':
        return <AdvancedMethodsPage />;
      default:
        return <HomePage setPage={setPage} setShopFilter={setShopFilter} />;
    }
  };
  
  const isKnowledgePage = ['about', 'crop-guides', 'livestock-guides', 'advanced-methods'].includes(page);

  return (
    <ThemeProvider>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <Header 
            page={page}
            setPage={setPage} 
            toggleCart={() => setIsCartOpen(!isCartOpen)} 
          />
          <main className="flex-grow flex flex-col">
            {renderPage()}
          </main>
          {page !== 'chatbot' && !isKnowledgePage && <Footer />}
          <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          {page !== 'chatbot' && <WhatsAppCTA isFloating={true} />}
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
