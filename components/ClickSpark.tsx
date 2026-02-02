import React, { useEffect, useState } from 'react';

interface Spark {
  id: number;
  x: number;
  y: number;
}

const ClickSpark: React.FC = () => {
  const [sparks, setSparks] = useState<Spark[]>([]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newSpark = { id: Date.now(), x: e.clientX, y: e.clientY };
      setSparks((prev) => [...prev, newSpark]);

      // Remove spark after animation
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== newSpark.id));
      }, 1000);
    };

    window.addEventListener('mousedown', handleClick); // mousedown feels more responsive than click
    return () => window.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
      {sparks.map((spark) => (
        <SparkBurst key={spark.id} x={spark.x} y={spark.y} />
      ))}
    </div>
  );
};

const SparkBurst: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  return (
    <div style={{ left: x, top: y }} className="absolute">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-spark-fly"
          style={{
            transform: `rotate(${i * 45}deg)`,
            // We use a custom variable to randomize distance in CSS if needed, 
            // but for simplicity we'll handle direction via rotation
            ['--angle' as any]: `${i * 45}deg`
          }}
        >
            <div className="w-full h-full bg-blue-400 rounded-full animate-spark-fade"></div>
        </div>
      ))}
      <div className="absolute w-8 h-8 -ml-4 -mt-4 border border-blue-400 rounded-full animate-ping opacity-75"></div>
    </div>
  );
};

// Add styles locally or in global CSS. For this snippet, we assume Tailwind config or Global CSS handles standard anims.
// Since we can't easily inject keyframes into index.html from here without messy strings, 
// we'll rely on a style tag injection or assume the `animate-ping` handles the main ripple.
// For the particles, let's inject a style tag component.

export const SparkStyles = () => (
    <style>{`
        @keyframes spark-fly {
            0% { transform: rotate(var(--angle)) translateY(0); opacity: 1; }
            100% { transform: rotate(var(--angle)) translateY(40px); opacity: 0; }
        }
        .animate-spark-fly {
            animation: spark-fly 0.6s ease-out forwards;
        }
        @keyframes spark-fade {
            0% { transform: scale(1); }
            100% { transform: scale(0); }
        }
        .animate-spark-fade {
            animation: spark-fade 0.6s ease-out forwards;
        }
    `}</style>
);

export default ClickSpark;