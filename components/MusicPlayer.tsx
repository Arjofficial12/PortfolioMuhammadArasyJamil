import React, { useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useMusic } from './MusicContext';

const MusicPlayer: React.FC = () => {
  const { isPlaying, togglePlay, isMuted, toggleMute } = useMusic();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Using a copyright-free lofi track
  const trackUrl = "https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3"; 

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
            console.log("Audio playback failed (likely browser policy):", e);
            // Optional: reset state if autoplay fails
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <div className="fixed bottom-6 right-24 z-40 hidden lg:flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
      <audio ref={audioRef} src={trackUrl} loop />
      
      <div className={`glass-panel p-3 rounded-full flex items-center gap-4 border border-white/5 bg-black/60 backdrop-blur-xl transition-all duration-300 ${isPlaying ? 'border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'hover:border-white/20'}`}>
        
        {/* Visualizer Simulation */}
        <div className="flex items-end gap-[2px] h-4 w-8">
            {[...Array(5)].map((_, i) => (
                <div 
                    key={i} 
                    className={`w-1 bg-blue-400 rounded-t-sm transition-all duration-100 ease-in-out ${isPlaying ? 'animate-pulse' : 'h-1'}`}
                    style={{ 
                        height: isPlaying ? `${Math.random() * 100}%` : '20%',
                        animationDelay: `${i * 0.1}s`,
                        animationDuration: '0.4s'
                    }}
                ></div>
            ))}
        </div>

        <div className="flex items-center gap-3">
            <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider max-w-[80px] truncate">
                   {isPlaying ? "Cyber Focus" : "Paused"}
                </span>
                <span className="text-[8px] text-slate-500 font-mono">LOFI STATION</span>
            </div>

            <button 
                onClick={togglePlay}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
            >
                {isPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
            </button>
            
            <div className="h-4 w-px bg-white/10"></div>
            
            <button 
                onClick={toggleMute}
                className="text-slate-400 hover:text-white transition-colors"
            >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;