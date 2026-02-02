import React, { useRef } from 'react';
import { Bot, LineChart, Code2, Cpu, Globe, Shield } from 'lucide-react';
import { RADAR_DATA } from '../constants';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const TiltCard = ({ children, className, colSpan = "" }: { children?: React.ReactNode, className?: string, colSpan?: string }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 4;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    return (
        <div 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`${colSpan} glass-panel rounded-[2rem] transition-transform duration-200 ease-out will-change-transform ${className}`}
            style={{ transformStyle: 'preserve-3d' }}
        >
            {children}
        </div>
    );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="bg-black py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-semibold text-white tracking-tighter mb-6">
            Capabilities.
          </h2>
        </div>

        {/* Bento Grid Layout with Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-rows-[auto] gap-4">
          
          {/* Card 1: Main AI Focus (Large) */}
          <TiltCard colSpan="col-span-1 md:col-span-2 row-span-2" className="p-8 md:p-12 relative group hover:bg-white/[0.04]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-50"></div>
            <div className="relative z-10 h-full flex flex-col justify-between" style={{ transform: 'translateZ(20px)' }}>
                <div>
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white border border-white/10 shadow-lg">
                        <Bot size={24} />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">Agentic AI & RAG</h3>
                    <p className="text-slate-400 text-lg leading-relaxed max-w-md">
                        Building autonomous systems that don't just answer queries but execute complex financial workflows. Specializing in Retrieval-Augmented Generation for compliance.
                    </p>
                </div>
                <div className="mt-8 opacity-50 group-hover:opacity-100 transition-opacity">
                    <span className="text-blue-400 font-medium flex items-center gap-2">Learn more <span className="text-xl">→</span></span>
                </div>
            </div>
          </TiltCard>

          {/* Card 2: Stats/Radar (Tall) */}
          <TiltCard colSpan="col-span-1 row-span-2" className="p-6 flex flex-col justify-center items-center relative">
             <h4 className="absolute top-8 left-8 text-sm font-bold uppercase tracking-widest text-slate-500" style={{ transform: 'translateZ(10px)' }}>Expertise</h4>
             <div className="w-full h-[250px] mt-8" style={{ transform: 'translateZ(30px)' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                      <PolarGrid stroke="#334155" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="Skill Level"
                        dataKey="A"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fill="#3b82f6"
                        fillOpacity={0.5}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
             </div>
          </TiltCard>

          {/* Card 3: Fintech (Small) */}
          <TiltCard className="p-8 hover:bg-white/[0.04]">
            <div style={{ transform: 'translateZ(20px)' }}>
                <LineChart className="text-emerald-400 mb-4" size={32} />
                <h3 className="text-xl font-bold text-white mb-2">Fintech Analysis</h3>
                <p className="text-sm text-slate-400">Macro-economic forecasting and fraud detection intelligence.</p>
            </div>
          </TiltCard>

          {/* Card 4: Full Stack (Small) */}
          <TiltCard className="p-8 hover:bg-white/[0.04]">
            <div style={{ transform: 'translateZ(20px)' }}>
                <Code2 className="text-purple-400 mb-4" size={32} />
                <h3 className="text-xl font-bold text-white mb-2">Full Stack</h3>
                <p className="text-sm text-slate-400">Scalable architecture using Next.js, FastAPI, and Cloud Native tech.</p>
            </div>
          </TiltCard>

           {/* Card 5: Wide Bottom (Cloud) */}
           <TiltCard colSpan="col-span-1 md:col-span-2" className="p-8 flex items-center justify-between hover:bg-white/[0.04] relative overflow-hidden">
                <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
                    <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                        <Globe size={24} className="text-indigo-400" /> 
                        Global Infrastructure
                    </h3>
                    <p className="text-slate-400">Deploying on AWS, GCP, and Azure with enterprise-grade security.</p>
                </div>
                <div className="absolute right-[-20px] bottom-[-20px]" style={{ transform: 'translateZ(10px)' }}>
                    <Cpu size={120} className="text-white/[0.03]" />
                </div>
           </TiltCard>
           
           {/* Card 6: Security (Small) */}
           <TiltCard colSpan="col-span-1 md:col-span-2" className="p-8 flex flex-col justify-center hover:bg-white/[0.04] bg-gradient-to-br from-blue-900/20 to-transparent">
                <div style={{ transform: 'translateZ(20px)' }}>
                    <Shield className="text-blue-300 mb-4" size={32} />
                    <h3 className="text-xl font-bold text-white">Regulator-Grade Compliance</h3>
                    <p className="text-sm text-slate-400 mt-2">Trusted by Ministry of Investment & Religious Affairs.</p>
                </div>
           </TiltCard>

        </div>
      </div>
    </section>
  );
};

export default Services;