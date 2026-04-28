
import React from 'react';
import AnimatedDiv from './AnimatedDiv';
import { useLanguage } from '../src/i18n/LanguageContext';

const History: React.FC = () => {
    const { t } = useLanguage();
    
    // Type the milestones array
    const milestonesData = [
        {
            year: "1992",
            title: t('history.milestones.0.title'),
            description: t('history.milestones.0.description')
        },
        {
            year: "1994",
            title: t('history.milestones.1.title'),
            description: t('history.milestones.1.description')
        },
        {
            year: "2001",
            title: t('history.milestones.2.title'),
            description: t('history.milestones.2.description')
        },
        {
            year: "2002",
            title: t('history.milestones.3.title'),
            description: t('history.milestones.3.description')
        }
    ];

    return (
        <section id="history" className="py-20 md:py-32 bg-black">
            <div className="container mx-auto px-6">
                {/* Header */}
                <AnimatedDiv>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
                            {t('history.title')}
                        </h2>
                        <p className="text-xl text-neutral-400 mb-4">
                            {t('history.subtitle')}
                        </p>
                        <p className="text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                            {t('history.intro')}
                        </p>
                    </div>
                </AnimatedDiv>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-600 to-neutral-800 hidden md:block"></div>

                    {/* Milestones */}
                    <div className="space-y-12">
                        {milestonesData.map((milestone, index) => (
                            <AnimatedDiv key={milestone.year} delay={index * 100}>
                                <div className={`flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                    {/* Content */}
                                    <div className="flex-1">
                                        <div className="bg-neutral-900/50 rounded-lg border border-neutral-800 p-8 h-full">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-red-600 font-orbitron font-bold text-2xl">
                                                    {milestone.year}
                                                </span>
                                                <div className="h-px flex-1 bg-gradient-to-r from-red-600 to-transparent"></div>
                                            </div>
                                            <h3 className="text-2xl font-orbitron font-bold text-white mb-3 uppercase tracking-wider">
                                                {milestone.title}
                                            </h3>
                                            <p className="text-neutral-400 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Timeline dot */}
                                    <div className="flex justify-center md:flex-col items-center md:flex-1">
                                        <div className="w-8 h-8 md:w-6 md:h-6 rounded-full bg-red-600 border-4 border-black shadow-lg shadow-red-600/50 z-10"></div>
                                    </div>

                                    {/* Empty space for alternating layout */}
                                    <div className="flex-1 hidden md:block"></div>
                                </div>
                            </AnimatedDiv>
                        ))}
                    </div>
                </div>

                {/* Legacy Statement */}
                <AnimatedDiv delay={400}>
                    <div className="mt-20 pt-12 border-t border-neutral-800 text-center">
                        <p className="text-lg text-neutral-400 italic max-w-3xl mx-auto">
                            "O Toyota Supra MK4 transcendeu os limites da indústria automotiva, deixando um legado que continua inspirando engenheiros, designers e fãs de automóveis em todo o mundo."
                        </p>
                        <p className="text-sm text-neutral-500 mt-6">
                            — Celebrando uma Lenda Eterna
                        </p>
                    </div>
                </AnimatedDiv>
            </div>
        </section>
    );
};

export default History;
