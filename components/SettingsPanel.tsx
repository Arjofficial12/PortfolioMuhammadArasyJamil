import React, { useState } from 'react';
import { Settings, X, Monitor, Cpu, Volume2, VolumeX, Palette } from 'lucide-react';
import { useAudio } from './AudioEngine';
import { useMusic } from './MusicContext';

interface SettingsPanelProps {
  onThemeChange: (theme: string) => void;
  currentTheme: string;
  onLowPowerMode: (enabled: boolean) => void;
  lowPowerMode: boolean;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ onThemeChange, currentTheme, onLowPowerMode, lowPowerMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { playSound, isMuted: sfxMuted, toggleMute: toggleSfx } = useAudio();
  const { togglePlay, isPlaying } = useMusic();

  const handleThemeChange = (theme: string) => {
    playSound('click');
    onThemeChange(theme);
  };

  const handleToggle = () => {
      if (isOpen) playSound('click'); // close sound
      else playSound('boot'); // open sound
      setIsOpen(!isOpen);
  };

  return (
    <div className="fixed top-6 right-6 z-50 font-sans">
        <button 
            onClick={handleToggle}
            className={`w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-white text-black rotate-90' : 'bg-black/50 backdrop-blur-md text-white hover:bg-white/10'}`}
        >
            {isOpen ? <X size={20} /> : <Settings size={20} />}
        </button>

        {isOpen && (
            <div className="absolute top-16 right-0 w-[300px] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl animate-fade-in-up origin-top-right">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                    <Settings size={16} className="text-blue-500" />
                    <span className="text-sm font-bold tracking-widest uppercase text-white">System Config</span>
                </div>

                <div className="space-y-6">
                    {/* Theme Selector */}
                    <div className="space-y-3">
                        <label className="text-xs text-slate-500 font-bold uppercase flex items-center gap-2">
                            <Palette size={12} /> Visual Theme
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                            <button 
                                onClick={() => handleThemeChange('blue')}
                                className={`h-10 rounded-lg border flex items-center justify-center transition-all ${currentTheme === 'blue' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'}`}
                            >
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            </button>
                            <button 
                                onClick={() => handleThemeChange('green')}
                                className={`h-10 rounded-lg border flex items-center justify-center transition-all ${currentTheme === 'green' ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'}`}
                            >
                                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                            </button>
                            <button 
                                onClick={() => handleThemeChange('purple')}
                                className={`h-10 rounded-lg border flex items-center justify-center transition-all ${currentTheme === 'purple' ? 'bg-purple-500/20 border-purple-500 text-purple-400' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'}`}
                            >
                                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                            </button>
                        </div>
                    </div>

                    {/* Performance */}
                    <div className="space-y-3">
                        <label className="text-xs text-slate-500 font-bold uppercase flex items-center gap-2">
                            <Cpu size={12} /> Performance
                        </label>
                        <button 
                            onClick={() => { playSound('click'); onLowPowerMode(!lowPowerMode); }}
                            className={`w-full py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-between transition-all ${lowPowerMode ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' : 'bg-white/5 border-white/5 text-slate-400'}`}
                        >
                            <span>Low Power Mode (Zen)</span>
                            <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${lowPowerMode ? 'bg-amber-500' : 'bg-slate-700'}`}>
                                <div className={`w-3 h-3 bg-white rounded-full shadow-sm transition-transform ${lowPowerMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
                            </div>
                        </button>
                    </div>

                    {/* Audio */}
                    <div className="space-y-3">
                        <label className="text-xs text-slate-500 font-bold uppercase flex items-center gap-2">
                            <Volume2 size={12} /> Audio System
                        </label>
                        <div className="flex gap-2">
                            <button 
                                onClick={toggleSfx}
                                className={`flex-1 py-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-2 transition-all ${!sfxMuted ? 'bg-white text-black' : 'bg-white/5 border-white/5 text-slate-400'}`}
                            >
                                SFX {sfxMuted ? 'OFF' : 'ON'}
                            </button>
                            <button 
                                onClick={togglePlay}
                                className={`flex-1 py-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-2 transition-all ${isPlaying ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/5 text-slate-400'}`}
                            >
                                BGM {isPlaying ? 'ON' : 'OFF'}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        )}
    </div>
  );
};

export default SettingsPanel;