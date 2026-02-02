import React, { useEffect, useState } from 'react';
import { useAudio } from './AudioEngine';
import MatrixRain from './MatrixRain';

const KonamiCode: React.FC = () => {
  const [input, setInput] = useState<string[]>([]);
  const [activated, setActivated] = useState(false);
  const { playSound } = useAudio();

  const sequence = [
    "ArrowUp", "ArrowUp", 
    "ArrowDown", "ArrowDown", 
    "ArrowLeft", "ArrowRight", 
    "ArrowLeft", "ArrowRight", 
    "b", "a"
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const newItem = e.key;
      const newInput = [...input, newItem].slice(-sequence.length);
      setInput(newInput);

      if (JSON.stringify(newInput) === JSON.stringify(sequence)) {
        setActivated(true);
        playSound('success'); // Or a custom hack sound
        setTimeout(() => setActivated(false), 10000); // Disable after 10s
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, playSound]);

  if (!activated) return null;

  return (
    <>
      <MatrixRain />
      <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100001] bg-black border border-green-500 text-green-500 px-6 py-2 rounded-full font-mono font-bold animate-pulse shadow-[0_0_20px_#22c55e]">
         GOD_MODE_ENABLED
      </div>
    </>
  );
};

export default KonamiCode;