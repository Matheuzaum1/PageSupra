
import React, { useState } from 'react';
import AnimatedDiv from './AnimatedDiv';
import { useLanguage } from '../src/i18n/LanguageContext';

interface VideoOption {
  title: string;
  src: string;
}

interface CultureCardProps {
  title: string;
  description: string;
  videoPlaceholder: string;
  videoSrc?: string;
  videos?: VideoOption[];
  delay: number;
}

const CultureCard: React.FC<CultureCardProps> = ({ title, description, videoPlaceholder, videoSrc, videos, delay }) => {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  
  const currentVideoSrc = videos ? videos[selectedVideoIndex].src : videoSrc;

  return (
    <AnimatedDiv delay={delay}>
      <div className="bg-neutral-900/50 rounded-lg border border-neutral-800 overflow-hidden">
        {/* Video Selection Buttons */}
        {videos && videos.length > 0 && (
          <div className="flex gap-2 p-4 bg-black/50 border-b border-neutral-800">
            {videos.map((video, index) => (
              <button
                key={index}
                onClick={() => setSelectedVideoIndex(index)}
                className={`px-4 py-2 rounded-lg border transition-all duration-300 text-sm font-medium uppercase tracking-wider ${
                  selectedVideoIndex === index
                    ? "bg-red-600 border-red-600 text-white"
                    : "bg-neutral-900 border-neutral-700 text-neutral-400 hover:border-red-600 hover:text-white"
                }`}
              >
                {video.title}
              </button>
            ))}
          </div>
        )}
        {/* Video or Placeholder */}
        <div className="aspect-video bg-neutral-800/50 flex items-center justify-center relative group">
          {currentVideoSrc ? (
            <>
              <video 
                key={currentVideoSrc}
                autoPlay 
                muted
                loop 
                playsInline
                preload="metadata"
                controls
                className="w-full h-full object-cover"
                onError={(e) => console.log("Erro ao carregar vídeo:", e)}
              >
                <source src={currentVideoSrc} type="video/mp4" />
              </video>
            </>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full border-2 border-neutral-500 flex items-center justify-center group-hover:border-red-500 transition-colors duration-300">
                  <svg className="w-6 h-6 text-neutral-500 group-hover:text-red-500 transition-colors duration-300 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-neutral-500 text-sm tracking-wider uppercase">{videoPlaceholder}</p>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="text-2xl font-orbitron font-bold text-white mb-4 uppercase tracking-wider">
            {title}
          </h3>
          <p className="text-neutral-400 leading-relaxed text-base">
            {description}
          </p>
        </div>
      </div>
    </AnimatedDiv>
  );
};

const CultureSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="culture" className="py-20 md:py-32 bg-black">
      <div className="container mx-auto px-6">
        <AnimatedDiv>
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center mb-4">
            {t('culture.title')}
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto text-center mb-16">
            {t('culture.subtitle')}
          </p>
        </AnimatedDiv>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <CultureCard
            title={t('culture.ff.title')}
            description={t('culture.ff.description')}
            videos={[
              {
                title: t('culture.ff.supraVsFerrari'),
                src: "/videos/supraVsFerrari.mp4"
              },
              {
                title: t('culture.ff.supraVsCharger'),
                src: "/videos/supraVsCharger.mp4"
              }
            ]}
            videoPlaceholder={t('culture.videoPlaceholder')}
            delay={0}
          />
          <CultureCard
            title={t('culture.gaming.title')}
            description={t('culture.gaming.description')}
            videos={[
              {
                title: t('culture.gaming.nfsUSupra'),
                src: "/videos/NSFSUSupra.mp4"
              },
              {
                title: t('culture.gaming.fh5Supra'),
                src: "/videos/FH5Supra.mp4"
              }
            ]}
            videoPlaceholder={t('culture.videoPlaceholder')}
            delay={200}
          />
        </div>
      </div>
    </section>
  );
};

export default CultureSection;
