
import React, { useRef } from 'react';
import useOnScreen from '../hooks/useOnScreen';

interface AnimatedDivProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const AnimatedDiv: React.FC<AnimatedDivProps> = ({ children, delay = 0, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref, 0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${onScreen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimatedDiv;
