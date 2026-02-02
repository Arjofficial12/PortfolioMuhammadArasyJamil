import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Command } from 'lucide-react';
import StatsCounter from './StatsCounter';
import GithubHeatmap from './GithubHeatmap';
import HyperText from './HyperText';
import { useAudio } from './AudioEngine';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [offset, setOffset] = useState(0);
  const { playSound } = useAudio();

  // Neural Network Animation Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Particles
    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = [];
    const particleCount = width < 768 ? 40 : 80;
    const connectionDistance = 180;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3, // Slower, more elegant
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.4)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / connectionDistance) * 0.15})`; // Subtler lines
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToProjects = () => {
      playSound('click');
      const element = document.getElementById('projects');
      if (element) {
          const headerOffset = 100;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
          });
      }
  };

  const openCommandPalette = () => {
      playSound('click');
      window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black pt-20">
      
      {/* Interactive Neural Network Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
      />
      
      {/* Cinematic Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 z-20 flex flex-col items-center text-center relative mt-10">
        
        {/* Animated Badge */}
        <div className="animate-fade-in-up opacity-0 mb-8" style={{ animationDelay: '0.1s' }}>
             <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-900/5 backdrop-blur-md shadow-[0_0_20px_rgba(37,99,235,0.1)] hover:border-blue-500/50 transition-colors group cursor-crosshair">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-[10px] md:text-xs font-mono font-bold text-blue-200 tracking-widest uppercase group-hover:text-white transition-colors">
                    SYSTEM ONLINE • V2.0.4
                </span>
             </div>
        </div>

        {/* Kinetic Name Typography */}
        <div className="relative animate-fade-in-up opacity-0 mb-6" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter leading-[0.9] relative z-20 mix-blend-screen text-white">
            <span className="block text-slate-300">MUHAMMAD</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-200">
                <HyperText text="ARASY JAMIL" />
            </span>
          </h1>
        </div>

        {/* Subtitle / Value Proposition */}
        <div className="animate-fade-in-up opacity-0 flex flex-col items-center gap-4 mb-10" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-xl md:text-2xl text-slate-400 font-light tracking-wide flex flex-col md:flex-row items-center gap-3">
               <span>AI Engineer</span>
               <span className="hidden md:inline w-1 h-1 bg-slate-500 rounded-full"></span>
               <span>Full Stack Developer</span>
               <span className="hidden md:inline w-1 h-1 bg-slate-500 rounded-full"></span>
               <span>Tech Entrepreneur</span>
            </h2>
        </div>

        <p className="animate-fade-in-up opacity-0 text-base md:text-lg text-slate-400 max-w-2xl font-light leading-relaxed mb-10" style={{ animationDelay: '0.5s' }}>
           Merging <strong className="text-white">Agentic AI</strong> with <strong className="text-white">Institutional Markets</strong>. <br className="hidden md:block" />
           Trusted by National Ministries to architect the OS of tomorrow.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up opacity-0 flex flex-col sm:flex-row gap-5 mb-16" style={{ animationDelay: '0.7s' }}>
             <button 
                onClick={handleScrollToProjects}
                onMouseEnter={() => playSound('hover')}
                className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-sm md:text-base hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,255,255,0.2)] overflow-hidden"
             >
                <span className="relative z-10 flex items-center gap-2">Explore Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-200 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
             </button>
             
             <button 
                onClick={openCommandPalette}
                onMouseEnter={() => playSound('hover')}
                className="px-8 py-4 bg-white/5 backdrop-blur-md text-white border border-white/10 rounded-full font-semibold text-sm md:text-base hover:bg-white/10 transition-all flex items-center justify-center hover:border-blue-500/50 hover:text-blue-400 gap-2 group"
             >
                <Command size={18} className="group-hover:text-blue-400 transition-colors" />
                <span className="flex items-center gap-1">Command Menu</span>
             </button>
        </div>

        {/* Live Stats Counter & Git Activity */}
        <div className="animate-fade-in-up opacity-0 w-full max-w-5xl flex flex-col md:flex-row gap-8 items-center justify-center" style={{ animationDelay: '0.9s' }}>
            <div className="flex-1 w-full">
                <StatsCounter />
            </div>
            <div className="hidden md:block scale-90 origin-right">
               <GithubHeatmap />
            </div>
        </div>

      </div>
      
      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20 animate-bounce z-20 mix-blend-difference cursor-pointer hover:text-white transition-colors"
        style={{ opacity: Math.max(0, 1 - offset / 200) }}
        onClick={() => {
            playSound('click');
            window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
        }}
      >
        <ChevronDown size={28} />
      </div>
    </section>
  );
};

export default Hero;