import React, { useState, useEffect } from 'react';
import { Globe, Wifi, MapPin } from 'lucide-react';
import { PROFILE } from '../constants';

const StatusWidget: React.FC = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Padang/WIB is UTC+7
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Jakarta'
      };
      setTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40 hidden md:flex flex-col gap-3 font-mono text-xs animate-fade-in-up" style={{ animationDelay: '2s' }}>
       
       {/* Status Pill */}
       <div className="glass-panel px-4 py-2 rounded-full flex items-center gap-3 border border-white/5 bg-black/40 backdrop-blur-md hover:border-green-500/30 transition-colors group cursor-default shadow-lg">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-slate-300 group-hover:text-white transition-colors">AVAILABLE FOR WORK</span>
       </div>

       {/* Location & Time */}
       <div className="glass-panel p-4 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-md flex flex-col gap-2 hover:border-blue-500/30 transition-colors shadow-lg">
          <div className="flex items-center justify-between gap-8 text-slate-500 uppercase tracking-wider">
             <span className="flex items-center gap-1.5"><Globe size={10} /> Local Time (WIB)</span>
             <Wifi size={10} className="text-blue-500" />
          </div>
          <div className="text-xl font-bold text-white tabular-nums">
             {time}
          </div>
          <div className="w-full h-px bg-white/10 my-1"></div>
          <div className="flex items-center gap-2 text-slate-400">
             <MapPin size={10} />
             <span>{PROFILE.location.split(',')[0]}</span>
          </div>
       </div>

    </div>
  );
};

export default StatusWidget;