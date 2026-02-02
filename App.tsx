import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import AIChat from './components/AIChat';
import CommandPalette from './components/CommandPalette';
import ClickSpark, { SparkStyles } from './components/ClickSpark';
import BootSequence from './components/BootSequence';
import StatusWidget from './components/StatusWidget';
import MusicPlayer from './components/MusicPlayer';
import FinancialExperience from './components/FinancialExperience';
import HireMeModal from './components/HireMeModal';
import SpotlightBackground from './components/SpotlightBackground';
import KonamiCode from './components/KonamiCode';
import { AudioProvider } from './components/AudioEngine';
import { MusicProvider } from './components/MusicContext';

const AppContent: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);

  useEffect(() => {
    // Prevent running logic while boot sequence is active
    if (loading) return;

    // Scroll Progress Logic
    const handleScroll = () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = `${totalScroll / windowHeight}`;
        setScrollProgress(Number(scroll));
    };

    window.addEventListener('scroll', handleScroll);

    // Reveal Animation Logic
    setTimeout(() => {
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        }, {
          threshold: 0.1,
          rootMargin: "0px 0px -100px 0px"
        });

        revealElements.forEach(element => {
          revealObserver.observe(element);
        });
    }, 100);

    // Custom Cursor Logic
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', moveCursor);

    // Hire Modal Custom Event Listener
    const handleOpenHireModal = () => setIsHireModalOpen(true);
    window.addEventListener('open-hire-modal', handleOpenHireModal);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('open-hire-modal', handleOpenHireModal);
    };
  }, [loading]); 

  if (loading) return <BootSequence onComplete={() => setLoading(false)} />;

  return (
    <div className="antialiased selection:bg-blue-600/30 selection:text-white relative bg-black min-h-screen text-slate-200">
      <SparkStyles />
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-blue-500 via-accent-500 to-purple-500 z-[100] transition-all duration-100 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: `${scrollProgress * 100}%` }}></div>

      {/* Global Backgrounds */}
      <SpotlightBackground />
      <div className="fixed inset-0 z-[1] pointer-events-none bg-noise opacity-[0.03] mix-blend-overlay"></div>
      
      {/* Custom Cursor */}
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full z-[9999] pointer-events-none mix-blend-difference transition-transform duration-75 lg:block hidden"
        style={{ transform: `translate(${cursorPos.x - 4}px, ${cursorPos.y - 4}px)` }}
      />
      <div 
        className="fixed top-0 left-0 w-8 h-8 border border-white/30 rounded-full z-[9998] pointer-events-none transition-transform duration-500 ease-out lg:block hidden"
        style={{ transform: `translate(${cursorPos.x - 16}px, ${cursorPos.y - 16}px)` }}
      />

      <Header onHireClick={() => setIsHireModalOpen(true)} />
      
      <main className="relative z-10">
        <Hero />
        <TechStack />
        <FinancialExperience />
        <Services />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Testimonials />
        <Blog />
      </main>
      
      <Contact />
      <AIChat />
      <CommandPalette />
      <ClickSpark />
      <StatusWidget />
      <MusicPlayer />
      <HireMeModal isOpen={isHireModalOpen} onClose={() => setIsHireModalOpen(false)} />
      <KonamiCode />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AudioProvider>
      <MusicProvider>
        <AppContent />
      </MusicProvider>
    </AudioProvider>
  );
};

export default App;