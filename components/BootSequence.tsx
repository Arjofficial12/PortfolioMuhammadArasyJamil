import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface BootSequenceProps {
  onComplete: () => void;
}

const bootLines = [
  "INITIALIZING KERNEL...",
  "LOADING MODULES: [AI_ENGINE, FIN_ANALYTICS, REACT_CORE]...",
  "CONNECTING TO NEURAL NET...",
  "> MOUNTING VIRTUAL FILE SYSTEM...",
  "> BYPASSING SECURITY PROTOCOLS...",
  "> OPTIMIZING RENDER PIPELINE...",
  "ACCESS GRANTED.",
  "WELCOME, USER."
];

const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= bootLines.length) {
      setTimeout(onComplete, 800); // Delay before closing
      return;
    }

    const timeout = setTimeout(() => {
      setLines(prev => [...prev, bootLines[currentIndex]]);
      setCurrentIndex(prev => prev + 1);
    }, Math.random() * 300 + 100); // Random typing speed

    return () => clearTimeout(timeout);
  }, [currentIndex, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-start justify-end p-8 md:p-16 font-mono text-sm md:text-base">
      <div className="absolute top-8 left-8 flex items-center gap-2 text-blue-500 animate-pulse">
        <Terminal size={20} />
        <span className="tracking-widest font-bold">SYSTEM_BOOT_V2.0</span>
      </div>
      
      <div className="w-full max-w-2xl space-y-2">
        {lines.map((line, index) => (
          <div key={index} className="text-green-500/80 drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]">
            <span className="mr-2 opacity-50">[{new Date().toLocaleTimeString()}]</span>
            {line}
          </div>
        ))}
        <div className="flex items-center gap-2 text-green-500">
           <span className="animate-pulse">_</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-green-500 shadow-[0_0_20px_#22c55e] transition-all duration-300 ease-out" 
           style={{ width: `${(currentIndex / bootLines.length) * 100}%` }}>
      </div>
    </div>
  );
};

export default BootSequence;