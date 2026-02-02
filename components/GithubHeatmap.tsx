import React, { useMemo } from 'react';

const GithubHeatmap: React.FC = () => {
  // Generate fake contribution data
  const contributions = useMemo(() => {
    return Array.from({ length: 52 * 7 }).map(() => {
      const rand = Math.random();
      if (rand > 0.9) return 4; // High
      if (rand > 0.7) return 3;
      if (rand > 0.5) return 2;
      if (rand > 0.3) return 1;
      return 0; // None
    });
  }, []);

  const getColor = (level: number) => {
    switch(level) {
      case 4: return 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]';
      case 3: return 'bg-blue-600';
      case 2: return 'bg-blue-800';
      case 1: return 'bg-blue-900/40';
      default: return 'bg-white/5';
    }
  };

  return (
    <div className="flex flex-col gap-2 p-4 rounded-xl border border-white/5 bg-black/20 backdrop-blur-sm w-full max-w-sm">
      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono uppercase tracking-wider">
        <span>Git Activity</span>
        <span>Last Year</span>
      </div>
      <div className="grid grid-cols-[repeat(52,minmax(0,1fr))] gap-1 h-12 w-full">
        {contributions.map((level, i) => (
          <div 
            key={i} 
            className={`w-[3px] h-[3px] md:w-1 md:h-1 rounded-sm ${getColor(level)} transition-all duration-500 hover:scale-150`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default GithubHeatmap;