
import React from 'react';
import AnimatedDiv from './AnimatedDiv';
import { supraSpecsPT, supraSpecsEN } from '../src/data/specs';
import { useLanguage } from '../src/i18n/LanguageContext';

const SpecItem: React.FC<{ label: string; value: string; delay: number }> = ({ label, value, delay }) => {
    return (
        <AnimatedDiv delay={delay}>
            <div className="bg-neutral-900/50 p-6 rounded-lg border border-neutral-800 h-full">
                <p className="text-sm uppercase tracking-widest text-red-500">{label}</p>
                <p className="text-xl font-bold mt-2 text-white">{value}</p>
            </div>
        </AnimatedDiv>
    );
};

const Specs: React.FC = () => {
    const { t, language } = useLanguage();
    let itemDelay = 0;

    const supraSpecs = language === 'pt' ? supraSpecsPT : supraSpecsEN;

    const getCategoryTitle = (title: string): string => {
        return title;
    };

    return (
        <section id="specs" className="py-20 md:py-32 bg-black">
            <div className="container mx-auto px-6">
                <AnimatedDiv>
                    <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-4">{t('specs.title')}</h2>
                    <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
                        {t('specs.subtitle')}
                    </p>
                </AnimatedDiv>

                {supraSpecs.map((category) => (
                    <div key={category.title} className="mb-16">
                        <AnimatedDiv delay={itemDelay}>
                            <h3 className="text-2xl md:text-3xl font-orbitron font-bold mb-8 text-white uppercase tracking-wider">
                                {getCategoryTitle(category.title)}
                            </h3>
                        </AnimatedDiv>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {category.specs.map((spec) => {
                                itemDelay += 50;
                                return (
                                    <SpecItem
                                        key={spec.label}
                                        label={spec.label}
                                        value={spec.value}
                                        delay={itemDelay}
                                    />
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Specs;
