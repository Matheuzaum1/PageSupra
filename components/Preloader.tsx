
import React from 'react';
import { useLanguage } from '../src/i18n/LanguageContext';

interface PreloaderProps {
  loading: boolean;
}

const Preloader: React.FC<PreloaderProps> = ({ loading }) => {
  const { t } = useLanguage();
  
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-500 ${
        loading ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="text-center">
        <img 
          src="/img/b0e4d8f53e450032e72ed76b4b2137-removebg-preview.png" 
          alt="Supra" 
          className="h-32 md:h-48 w-auto mx-auto mb-4 animate-pulse"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        <p className="text-neutral-400 tracking-wider">{t('preloader.loading')}</p>
      </div>
    </div>
  );
};

export default Preloader;
