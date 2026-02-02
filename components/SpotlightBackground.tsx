import React, { useEffect, useRef } from 'react';

const SpotlightBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      containerRef.current.style.setProperty('--mouse-x', `${clientX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      
      {/* Base Grid */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)]"
      ></div>

      {/* Spotlight Interaction */}
      <div 
        className="absolute inset-0 transition-opacity duration-300 opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(29, 78, 216, 0.08), transparent 40%)`
        }}
      ></div>

      {/* Shooting Stars / Data Packets Effect */}
      <div className="absolute inset-0 overflow-hidden">
         {/* Horizontal Beams */}
         <div className="absolute top-[20%] left-[-10%] w-[40%] h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-30 animate-meteor duration-[3s]" style={{ animationDelay: '0s', top: '15%' }}></div>
         <div className="absolute top-[60%] left-[-10%] w-[30%] h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-20 animate-meteor duration-[5s]" style={{ animationDelay: '2s', top: '45%' }}></div>
         
         {/* Vertical Beams (Simulated via rotation in meteor keyframe or separate class) */}
         <div className="absolute top-[-10%] left-[30%] w-[1px] h-[40%] bg-gradient-to-b from-transparent via-purple-500 to-transparent opacity-30 animate-[pulse_3s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}></div>
         <div className="absolute bottom-[-10%] right-[20%] w-[1px] h-[50%] bg-gradient-to-t from-transparent via-blue-500 to-transparent opacity-20 animate-[pulse_5s_ease-in-out_infinite]" style={{ animationDelay: '3s' }}></div>
      </div>
      
    </div>
  );
};

export default SpotlightBackground;