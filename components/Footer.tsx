
import React from 'react';
import { useLanguage } from '../src/i18n/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    
    return (
        <footer className="bg-black border-t border-neutral-900">
            <div className="container mx-auto px-6 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 pb-8 border-b border-neutral-800">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-white font-orbitron font-bold text-sm uppercase tracking-widest mb-4">
                            {t('footer.company')}
                        </h3>
                        <p className="text-neutral-400 text-sm leading-relaxed">
                            {t('footer.address')}
                        </p>
                        <p className="text-neutral-400 text-sm mt-3">
                            Email: <a href={`mailto:${t('footer.email')}`} className="text-red-500 hover:text-red-400 transition-colors">{t('footer.email')}</a>
                        </p>
                        <p className="text-neutral-400 text-sm">
                            Phone: <a href={`tel:${t('footer.phone')}`} className="text-red-500 hover:text-red-400 transition-colors">{t('footer.phone')}</a>
                        </p>
                    </div>

                    {/* Project Info */}
                    <div>
                        <h3 className="text-white font-orbitron font-bold text-sm uppercase tracking-widest mb-4">
                            {t('footer.description')}
                        </h3>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                            {t('footer.disclaimer')}
                        </p>
                    </div>

                    {/* Credits */}
                    <div>
                        <h3 className="text-white font-orbitron font-bold text-sm uppercase tracking-widest mb-4">
                            Credits
                        </h3>
                        <p className="text-neutral-400 text-sm">
                            {t('footer.credits')}
                        </p>
                    </div>
                </div>

                {/* Copyright */}
                <div className="text-center">
                    <p className="text-neutral-600 text-xs">
                        {t('footer.copyright')}
                    </p>
                    <p className="text-neutral-700 text-xs mt-2">
                        Toyota and Supra are registered trademarks of Toyota Motor Corporation.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

