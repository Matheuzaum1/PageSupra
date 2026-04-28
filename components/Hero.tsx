
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <section id="hero" className="h-screen w-full flex items-center justify-center relative bg-black overflow-hidden">
            <video 
                className="absolute inset-0 w-full h-full object-cover opacity-70"
                autoPlay 
                loop 
                muted
            >
                <source src="/videos/THE PERFECT MK4 SUPRA DOSENT EXI... - Shokan Visuals (1080p, h264).mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
            <div className="relative z-10 text-center text-white p-4">
                <img 
                    src="/img/b0e4d8f53e450032e72ed76b4b2137-removebg-preview.png" 
                    alt="Supra" 
                    className={`h-24 md:h-36 lg:h-48 w-auto mx-auto transition-all duration-1000 ease-out ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ filter: 'brightness(0) invert(1)' }}
                />
            </div>
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <a href="#specs" aria-label="Scroll down">
                    <div className="w-6 h-10 border-2 border-neutral-400 rounded-full flex justify-center items-start p-1">
                        <div className="w-1 h-2 bg-neutral-400 rounded-full animate-bounce"></div>
                    </div>
                </a>
            </div>
        </section>
    );
};

export default Hero;
