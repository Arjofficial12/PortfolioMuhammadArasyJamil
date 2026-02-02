import React, { useState, useEffect } from 'react';
import { Home, User, Briefcase, Code, Mail, Cpu, Activity, Info } from 'lucide-react';
import Magnetic from './Magnetic';
import { useAudio } from './AudioEngine';

interface HeaderProps {
    onHireClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHireClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const { playSound } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to handle smooth scrolling with offset
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    playSound('click');

    if (targetId === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    const element = document.querySelector(targetId);
    if (element) {
        const headerOffset = 100; // Buffer for the fixed header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  };

  const navLinks = [
    { name: 'Home', href: '#', icon: <Home size={18} /> },
    { name: 'About', href: '#about', icon: <User size={18} /> }, // Added About
    { name: 'Finance', href: '#finance', icon: <Activity size={18} /> },
    { name: 'Work', href: '#projects', icon: <Briefcase size={18} /> },
    { name: 'Services', href: '#services', icon: <Cpu size={18} /> },
    { name: 'Exp', href: '#experience', icon: <Code size={18} /> },
    { name: 'Contact', href: '#contact', icon: <Mail size={18} /> },
  ];

  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center pointer-events-none px-4">
      <div 
        className={`pointer-events-auto transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) border border-white/10 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] flex items-center gap-2 md:gap-6 ${
            scrolled 
            ? 'bg-black/80 backdrop-blur-2xl rounded-full py-3 px-4 md:px-6 translate-y-2 border-accent-500/10' 
            : 'bg-black/40 backdrop-blur-xl rounded-2xl py-4 px-4 md:px-8 w-full md:w-auto max-w-4xl justify-between'
        }`}
      >
        {/* Personal Monogram Logo */}
        <Magnetic strength={0.2}>
            <a 
                href="#" 
                onClick={(e) => handleNavClick(e, '#')}
                className="flex items-center gap-2 group" 
                onMouseEnter={() => playSound('hover')}
            >
                <div className="w-10 h-10 bg-gradient-to-br from-accent-400 to-amber-700 rounded-full flex items-center justify-center font-serif font-bold text-black text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-transform duration-300">
                    M
                </div>
                <div className={`flex flex-col ${scrolled ? 'hidden md:flex' : 'flex'}`}>
                    <span className="text-white font-bold leading-none tracking-wide text-sm group-hover:text-accent-400 transition-colors">ARASY JAMIL</span>
                    <span className="text-[10px] text-slate-400 tracking-[0.2em] uppercase">AI Engineer</span>
                </div>
            </a>
        </Magnetic>

        {/* Separator */}
        <div className="h-8 w-px bg-white/10 hidden md:block"></div>

        {/* Navigation */}
        <nav className="hidden md:block">
            <ul className="flex items-center gap-1 md:gap-2">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <Magnetic strength={0.3}>
                            <a 
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                onMouseEnter={() => playSound('hover')}
                                className="relative group flex items-center justify-center px-4 py-2 rounded-full hover:bg-white/10 transition-all text-slate-400 hover:text-white"
                            >
                                <span className="relative z-10 hidden xl:block">{link.icon}</span>
                                <span className="block ml-0 xl:ml-2 text-sm font-medium tracking-wide relative z-10">{link.name}</span>
                                
                                {/* Active Glow */}
                                <div className="absolute inset-0 bg-accent-500/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                            </a>
                        </Magnetic>
                    </li>
                ))}
            </ul>
        </nav>

        {/* Mobile Navigation Icons Only */}
        <nav className="block md:hidden">
            <ul className="flex items-center gap-1">
                {navLinks.slice(1, 6).map((link) => ( // Show subset for mobile
                    <li key={link.name}>
                         <a 
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="p-2 text-slate-400 hover:text-white transition-colors"
                        >
                            {link.icon}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
        
        {/* CTA Button (Visible on large screens) */}
        <div className="hidden md:block pl-2">
            <Magnetic strength={0.4}>
                <button 
                    onClick={() => {
                        playSound('click');
                        if (onHireClick) onHireClick();
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className="inline-block bg-white text-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-accent-400 hover:scale-110 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                    Hire Me
                </button>
            </Magnetic>
        </div>

      </div>
    </div>
  );
};

export default Header;