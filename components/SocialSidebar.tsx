import React from 'react';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { PROFILE } from '../constants';
import { useAudio } from './AudioEngine';

const SocialSidebar: React.FC = () => {
  const { playSound } = useAudio();

  const links = [
    { icon: <Github size={20} />, href: "https://github.com/arasyjamil", label: "GitHub" },
    { icon: <Linkedin size={20} />, href: PROFILE.linkedin, label: "LinkedIn" },
    { icon: <Mail size={20} />, href: `mailto:${PROFILE.email}`, label: "Email" },
    { icon: <FileText size={20} />, href: "#", label: "Resume" }, // Link to actual resume
  ];

  return (
    <div className="fixed left-6 bottom-0 z-40 hidden lg:flex flex-col items-center gap-6 animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
      <div className="flex flex-col gap-6">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group relative p-3 rounded-full bg-black/20 border border-white/5 hover:bg-white/10 hover:border-blue-500/50 text-slate-400 hover:text-blue-400 transition-all duration-300 hover:-translate-y-1"
            onMouseEnter={() => playSound('hover')}
            onClick={() => playSound('click')}
          >
            {link.icon}
            
            {/* Tooltip */}
            <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-blue-900/80 text-blue-100 text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none backdrop-blur-sm border border-blue-500/30">
              {link.label}
            </span>
          </a>
        ))}
      </div>
      
      {/* Vertical Line */}
      <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent"></div>
    </div>
  );
};

export default SocialSidebar;