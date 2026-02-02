import React from 'react';
import { EXPERIENCE_DATA, COMMUNITY_DATA } from '../constants';
import { Calendar, MapPin, Users, Award, Building2, Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-[#020202] relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Professional Experience Section */}
        <div className="mb-32">
            <div className="flex flex-col items-center mb-20 text-center">
                <span className="text-accent-400 font-bold tracking-widest text-[10px] mb-3 uppercase bg-accent-500/5 px-4 py-1.5 rounded-full border border-accent-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">Career Trajectory</span>
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Professional Experience</h2>
                <p className="text-slate-400 max-w-2xl text-lg font-light leading-relaxed">
                    Proven track record in high-stakes environments, from <span className="text-white font-medium">National Government</span> appointments to <span className="text-white font-medium">Tech Entrepreneurship</span>.
                </p>
            </div>
            
            <div className="relative max-w-5xl mx-auto">
            {/* Vertical Line with Gradient */}
            <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-blue-500/50 to-transparent"></div>

            <div className="space-y-24">
                {EXPERIENCE_DATA.map((item, index) => {
                const isEven = index % 2 === 0;
                return (
                    <div key={item.id} className={`relative flex flex-col md:flex-row ${isEven ? 'md:flex-row-reverse' : ''} gap-8 group`}>
                    
                    {/* Timeline Dot with Glow */}
                    <div className="absolute left-[19px] md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-black rounded-full border-2 border-blue-500 z-10 mt-8 shadow-[0_0_20px_rgba(59,130,246,0.6)] group-hover:scale-150 transition-transform duration-500 flex items-center justify-center">
                         <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>

                    {/* Content Card */}
                    <div className="ml-16 md:ml-0 md:w-1/2">
                        <div className={`glass-panel p-8 rounded-3xl transition-all duration-500 hover:border-blue-500/30 ${!isEven ? 'md:mr-12' : 'md:ml-12'} relative overflow-hidden group`}>
                        
                        {/* Subtle spotlight inside card */}
                        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors"></div>

                        <div className="flex flex-col mb-6 relative z-10">
                            <div className="flex flex-wrap justify-between items-start gap-4 mb-2">
                                <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-blue-200 transition-colors">{item.role}</h3>
                                {item.type && (
                                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border whitespace-nowrap shrink-0 ${
                                    item.type.includes('National') 
                                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                                    : 'bg-blue-500/10 text-blue-300 border-blue-500/20'
                                }`}>
                                    {item.type}
                                </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2 text-slate-300 font-medium text-lg">
                                <Building2 size={18} className="text-blue-500" />
                                <span>{item.company}</span>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-8 pb-6 border-b border-white/5 font-mono tracking-wide relative z-10">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                {item.period}
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} />
                                {item.location}
                            </div>
                        </div>

                        <ul className="space-y-4 relative z-10">
                            {item.description.map((desc, idx) => (
                            <li key={idx} className="text-sm text-slate-400 flex items-start gap-3 group-hover:text-slate-300 transition-colors">
                                <span className="min-w-[6px] h-[6px] bg-blue-500 rounded-full mt-2 shadow-[0_0_8px_#3b82f6]"></span>
                                <span className="leading-relaxed">{desc}</span>
                            </li>
                            ))}
                        </ul>
                        </div>
                    </div>
                    </div>
                );
                })}
            </div>
            </div>
        </div>

        {/* Organizational & Community Section */}
        <div>
            <div className="flex flex-col items-center mb-16 text-center">
                <span className="text-blue-400 font-bold tracking-widest text-[10px] mb-3 uppercase bg-blue-500/5 px-4 py-1.5 rounded-full border border-blue-500/20">Leadership & Impact</span>
                <h2 className="text-3xl font-bold text-white mb-4">Organizational Leadership</h2>
                <p className="text-slate-400 max-w-2xl font-light">
                    Driving innovation and fostering growth within the developer ecosystem and national organizations.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                {COMMUNITY_DATA.map((item, index) => (
                    <div key={item.id} className={`glass-panel p-8 rounded-3xl group hover:bg-white/[0.03] transition-all duration-300`}>
                        <div className="flex items-start justify-between mb-6">
                            <div className="p-3 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl text-blue-400 border border-white/5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                {item.type?.includes('National') ? <Award size={24} className="text-amber-400" /> : <Users size={24} />}
                            </div>
                            <span className="text-xs font-mono text-slate-500 border border-white/5 px-2 py-1 rounded bg-black/50">{item.period}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{item.role}</h3>
                        <p className="text-sm text-slate-400 mb-6 font-medium flex items-center gap-2">
                             <Briefcase size={14} /> {item.company}
                        </p>
                        
                        <div className="space-y-3 pt-6 border-t border-white/5">
                            {item.description.map((desc, idx) => (
                                <p key={idx} className="text-sm text-slate-400 leading-relaxed">
                                    {desc}
                                </p>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;