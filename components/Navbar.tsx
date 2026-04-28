
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../src/i18n/LanguageContext';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-black/50 backdrop-blur-lg' : 'py-6 bg-transparent'}`}>
      <nav className="container mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="hover:opacity-80 transition-opacity">
          <img src="/img/Toyota-Logo.png" alt="Toyota" className="h-12 md:h-16 w-auto" style={{ filter: 'brightness(0) invert(1)' }} />
        </a>
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#history" className="text-neutral-300 hover:text-white transition-colors tracking-widest text-sm uppercase">{t('nav.history')}</a>
          <a href="#specs" className="text-neutral-300 hover:text-white transition-colors tracking-widest text-sm uppercase">{t('nav.specs')}</a>
          <a href="#gallery" className="text-neutral-300 hover:text-white transition-colors tracking-widest text-sm uppercase">{t('nav.gallery')}</a>
          <a href="#culture" className="text-neutral-300 hover:text-white transition-colors tracking-widest text-sm uppercase">{t('nav.culture')}</a>
          <div className="flex space-x-2 ml-4 pl-4 border-l border-neutral-700">
            <button
              onClick={() => setLanguage('pt')}
              className={`text-sm font-bold tracking-wider transition-colors ${language === 'pt' ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
            >
              PT
            </button>
            <span className="text-neutral-600">/</span>
            <button
              onClick={() => setLanguage('en')}
              className={`text-sm font-bold tracking-wider transition-colors ${language === 'en' ? 'text-white' : 'text-neutral-400 hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
