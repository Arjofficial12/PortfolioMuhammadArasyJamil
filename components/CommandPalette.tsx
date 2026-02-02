import React, { useEffect, useState } from 'react';
import { Search, Command, ArrowRight, CornerDownLeft, FileText, Mail, Code, Briefcase, Music, Terminal, Play, Pause } from 'lucide-react';
import { useAudio } from './AudioEngine';
import { useMusic } from './MusicContext';

interface CommandItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
  shortcut?: string;
  group: 'Navigation' | 'Actions' | 'System';
}

const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { playSound: playSfx } = useAudio(); // SFX
  const { togglePlay, isPlaying, toggleMute, isMuted } = useMusic(); // BGM

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const commands: CommandItem[] = [
    { 
      id: 'projects', 
      label: 'Go to Projects', 
      icon: <Briefcase size={16} />, 
      action: () => scrollTo('projects'),
      group: 'Navigation'
    },
    { 
      id: 'experience', 
      label: 'View Experience', 
      icon: <Code size={16} />, 
      action: () => scrollTo('experience'),
      group: 'Navigation'
    },
    { 
      id: 'contact', 
      label: 'Contact Me', 
      icon: <Mail size={16} />, 
      action: () => scrollTo('contact'),
      group: 'Navigation'
    },
    { 
      id: 'resume', 
      label: 'Download Resume', 
      icon: <FileText size={16} />, 
      action: () => window.open('#', '_blank'),
      group: 'Actions'
    },
    {
      id: 'toggle-music',
      label: isPlaying ? 'Pause Lofi Music' : 'Play Lofi Music',
      icon: isPlaying ? <Pause size={16} /> : <Play size={16} />,
      action: () => { togglePlay(); setIsOpen(false); },
      group: 'System'
    },
    {
      id: 'toggle-mute-bgm',
      label: isMuted ? 'Unmute Lofi Music' : 'Mute Lofi Music',
      icon: <Music size={16} />,
      action: () => { toggleMute(); setIsOpen(false); },
      group: 'System'
    },
    {
      id: 'reload-system',
      label: 'Reboot Interface',
      icon: <Terminal size={16} />,
      action: () => { window.location.reload(); },
      group: 'System'
    }
  ];

  const filteredCommands = commands.filter(cmd => 
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  // Group commands
  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    (acc[cmd.group] = acc[cmd.group] || []).push(cmd);
    return acc;
  }, {} as Record<string, CommandItem[]>);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
        playSfx('hover');
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    // Listener for custom event from Hero button
    const handleOpenEvent = () => {
        setIsOpen(true);
        playSfx('boot');
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleOpenEvent);

    return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('open-command-palette', handleOpenEvent);
    };
  }, [playSfx]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[20vh] animate-fade-in-up">
      <div className="w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-blue-500 blur-[10px]"></div>

        <div className="flex items-center px-4 py-4 border-b border-white/5">
          <Search className="text-slate-500 mr-3" size={20} />
          <input 
            type="text"
            autoFocus
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-white placeholder-slate-600 focus:outline-none text-lg"
            value={query}
            onChange={(e) => { setQuery(e.target.value); playSfx('typing'); }}
          />
          <div className="flex items-center gap-1 text-xs text-slate-500 bg-white/5 px-2 py-1 rounded border border-white/5">
            <span className="text-[10px]">ESC</span>
          </div>
        </div>

        <div className="py-2 px-2 max-h-[300px] overflow-y-auto">
          {Object.keys(groupedCommands).length > 0 ? (
            Object.keys(groupedCommands).map((group) => (
                <div key={group} className="mb-2">
                    <div className="px-2 py-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider">{group}</div>
                    {groupedCommands[group].map((cmd) => (
                        <button
                            key={cmd.id}
                            onClick={() => { playSfx('click'); cmd.action(); }}
                            onMouseEnter={() => playSfx('hover')}
                            className="w-full text-left px-3 py-3 rounded-lg flex items-center justify-between group hover:bg-blue-600 hover:text-white transition-colors text-slate-300"
                        >
                            <div className="flex items-center gap-3">
                                {cmd.icon}
                                <span>{cmd.label}</span>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                <CornerDownLeft size={14} />
                            </div>
                        </button>
                    ))}
                </div>
            ))
          ) : (
             <div className="p-4 text-center text-slate-500 text-sm">No commands found.</div>
          )}
        </div>

        <div className="px-4 py-2 bg-white/5 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500">
             <span>Navigation & Actions</span>
             <div className="flex items-center gap-2">
                 <Command size={10} /> 
                 <span>+ K</span>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;