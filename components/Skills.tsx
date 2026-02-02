import React from 'react';
import { SKILL_CATEGORIES, CERTIFICATIONS } from '../constants';
import { Award, Zap, Shield, CheckCircle } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-[#030303] border-t border-white/5 relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="mb-32">
            <div className="flex flex-col items-center text-center mb-16">
                 <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Technical Arsenal</h2>
                 <p className="text-slate-400 max-w-2xl">
                    A comprehensive toolkit refined through years of high-stakes problem solving.
                 </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((category) => (
                <div key={category.category} className="glass-panel group p-1 rounded-[2rem] bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/50 hover:to-accent-500/50 transition-all duration-500">
                    <div className="bg-[#080808] h-full rounded-[1.8rem] p-8 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
                        
                        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3 relative z-10">
                            <div className="p-2 rounded-lg bg-white/5 border border-white/10 group-hover:border-blue-500/50 group-hover:text-blue-400 transition-colors">
                                <Zap size={18} />
                            </div>
                            {category.category}
                        </h3>
                        
                        <div className="flex flex-wrap gap-2 relative z-10">
                            {category.skills.map((skill) => (
                            <span key={skill} className="text-xs font-bold px-3 py-1.5 rounded-md bg-white/5 border border-white/5 text-slate-400 group-hover:text-white group-hover:bg-white/10 transition-colors cursor-default">
                                {skill}
                            </span>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>

        {/* Premium Certifications Section */}
        <div className="relative">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Award size={24} className="text-accent-500" />
                        <span className="text-accent-500 font-bold tracking-widest text-xs uppercase">Verified Credentials</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white">
                        Global Certifications
                    </h2>
                </div>
                <div className="h-px bg-white/10 flex-grow hidden md:block ml-8 mb-4"></div>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
                {CERTIFICATIONS.map((cert, index) => (
                    <div 
                        key={cert.id} 
                        className="group relative h-[180px] rounded-2xl p-6 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]"
                        style={{
                            background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)`,
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}
                    >
                        {/* Metallic Sheen Effect on Hover */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 z-0"></div>
                        
                        {/* Card Chip Decoration */}
                        <div className="absolute top-6 right-6 w-12 h-8 rounded bg-gradient-to-br from-yellow-200 to-yellow-600 opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-xs shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                                    {cert.issuer.substring(0,2).toUpperCase()}
                                </div>
                                <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{cert.issuer}</span>
                            </div>
                            <h4 className="text-xl font-bold text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-colors">
                                {cert.name}
                            </h4>
                        </div>
                        
                        <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-4">
                            <span className="text-[10px] text-slate-500 font-mono">{cert.id.toUpperCase()}-VERIFIED</span>
                            <CheckCircle size={16} className="text-emerald-500 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;