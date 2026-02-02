import React, { useEffect, useState } from 'react';
import { useAudio } from './AudioEngine';
import { Brain, TrendingUp } from 'lucide-react';

interface NetflixIntroProps {
  onComplete: () => void;
}

// Fallback Symbol if image isn't generated yet: A fusion of Brain and Chart
const FusionSymbol: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <Brain size={64} className="text-blue-500 absolute mix-blend-screen" />
    <TrendingUp size={64} className="text-amber-500 absolute mix-blend-screen" />
    <div className="absolute inset-0 bg-white/20 blur-xl rounded-full"></div>
  </div>
);

const NetflixIntro: React.FC<NetflixIntroProps> = ({ onComplete }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const { playSound } = useAudio();
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Check if the generated logo exists (simulated check by trying to load)
    const img = new Image();
    img.src = '/fusion-logo.png';
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(false);

    // Sequence
    const sequence = async () => {
      // Step 0: Black screen (start)
      await new Promise(r => setTimeout(r, 500));
      
      // Step 1: Symbol Appears (Scale 1) & Sound
      setAnimationStep(1);
      playSound('intro'); 

      // Step 2: Zoom In (Scale Huge) - The "Netflix" zoom effect
      await new Promise(r => setTimeout(r, 1500));
      setAnimationStep(2);

      // Step 3: Fade out to content
      await new Promise(r => setTimeout(r, 500));
      onComplete();
    };

    sequence();
  }, [onComplete, playSound]);

  return (
    <div className={`fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden transition-opacity duration-700 ${animationStep === 2 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      
      <div 
        className={`relative transition-transform duration-[1500ms] cubic-bezier(0.85, 0, 0.15, 1) ${
          animationStep === 0 ? 'scale-0 opacity-0' : 
          animationStep === 1 ? 'scale-100 opacity-100' : 
          'scale-[30] opacity-0' /* The Zoom through effect */
        }`}
      >
        {/* The Symbol */}
        {imageLoaded ? (
            <img 
                src="/fusion-logo.png" 
                alt="Fusion Symbol" 
                className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-[0_0_30px_rgba(59,130,246,0.6)]"
            />
        ) : (
            <div className="flex flex-col items-center">
                <FusionSymbol className="w-32 h-32 md:w-48 md:h-48" />
                <h1 className="mt-8 text-2xl font-bold tracking-[0.5em] text-white uppercase font-mono">Arasy Jamil</h1>
            </div>
        )}
      </div>

    </div>
  );
};

export default NetflixIntro;