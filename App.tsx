
import React, { useState, useEffect } from 'react';
import { LanguageProvider } from './src/i18n/LanguageContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import History from './components/History';
import Specs from './components/Specs';
import Gallery from './components/Gallery';
import CultureSection from './components/CultureSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // Preloader duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <Preloader loading={loading} />
      <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />
        <main>
          <Hero />
          <History />
          <Specs />
          <Gallery />
          <CultureSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;
