
import React from 'react';
import AnimatedDiv from './AnimatedDiv';
import { useLanguage } from '../src/i18n/LanguageContext';

const galleryImages = [
    "/img/supra1.webp",
    "/img/supra2.png",
    "/img/supra3.webp",
    "/img/supra4.jpg",
    "/img/supra5.jpg",
    "/img/supra6.webp"
];

const GalleryItem: React.FC<{ src: string; alt: string; delay: number }> = ({ src, alt, delay }) => {
    return (
        <AnimatedDiv delay={delay} className="group overflow-hidden rounded-lg">
            <img 
                src={src} 
                alt={alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
            />
        </AnimatedDiv>
    );
};

const Gallery: React.FC = () => {
    const { t } = useLanguage();
    
    return (
        <section id="gallery" className="py-20 md:py-32 bg-neutral-950">
            <div className="container mx-auto px-6">
                <AnimatedDiv>
                    <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-4">{t('gallery.title')}</h2>
                    <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
                        {t('gallery.subtitle')}
                    </p>
                </AnimatedDiv>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {galleryImages.map((src, index) => (
                        <GalleryItem key={src} src={src} alt={`Supra JZA80 view ${index + 1}`} delay={index * 150} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
