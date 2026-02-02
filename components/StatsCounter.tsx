import React, { useEffect, useState } from 'react';

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
}

const stats: StatItem[] = [
  { label: "NIBs Validated", value: 3000, suffix: "+", prefix: "" },
  { label: "AI Models Deployed", value: 15, suffix: "+", prefix: "" },
  { label: "Years Experience", value: 6, suffix: "+", prefix: "" },
  { label: "SLA Uptime", value: 99, suffix: "%", prefix: "" },
];

const StatsCounter: React.FC = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const intervalTime = duration / steps;

    const timer = setInterval(() => {
      setCounts(prevCounts => 
        prevCounts.map((count, i) => {
          const target = stats[i].value;
          const step = Math.ceil(target / steps);
          if (count < target) {
            return Math.min(count + step, target);
          }
          return count;
        })
      );
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {stats.map((stat, index) => (
        <div key={index} className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center border border-white/5 hover:border-blue-500/30 transition-colors group">
          <div className="text-2xl md:text-4xl font-bold text-white mb-1 font-mono flex items-baseline">
            {stat.prefix}
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 group-hover:from-blue-400 group-hover:to-blue-600 transition-all">
                {counts[index]}
            </span>
            <span className="text-accent-500 text-lg ml-1">{stat.suffix}</span>
          </div>
          <div className="text-[10px] md:text-xs text-slate-500 uppercase tracking-widest font-bold">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;