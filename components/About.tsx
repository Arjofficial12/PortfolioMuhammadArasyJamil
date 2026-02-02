import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { EDUCATION, RADAR_DATA } from '../constants';
import { GraduationCap, Award, Building } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col xl:flex-row gap-16 items-start">
          
          {/* Left Column: Narrative */}
          <div className="w-full xl:w-1/2 flex flex-col gap-8 reveal">
            <div>
                <span className="text-blue-500 font-bold tracking-wider text-sm mb-4 block uppercase flex items-center gap-2">
                    <span className="w-8 h-[1px] bg-blue-500"></span>
                    The Architect
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                Bridging the gap between <span className="text-slate-500">Academic Theory</span> and <span className="text-blue-500">Industrial Application</span>.
                </h2>
                
                <div className="prose prose-invert text-slate-400 text-lg leading-relaxed mb-10 space-y-6 max-w-3xl">
                <p>
                    I am an Informatics Engineering student and Tech Entrepreneur at <strong className="text-white">Universitas Putra Indonesia YPTK Padang</strong>. My work exists at the intersection of <strong className="text-white">AI Engineering</strong> and <strong className="text-white">Global Finance</strong>.
                </p>
                <p>
                    As a National Appointee (SK Pusat) for both the <strong className="text-white">Ministry of Investment (BKPM)</strong> and the <strong className="text-white">Ministry of Religious Affairs</strong>, I have validated over 3,000 certifications, driving regional compliance.
                </p>
                <p>
                    Leading the <strong className="text-white">Dicoding Community Network</strong>, I architect educational roadmaps that empower thousands of developers.
                </p>
                </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
                 <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                     <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Building size={20} /></div>
                     <div>
                         <span className="block text-white font-bold">BKPM</span>
                         <span className="text-xs text-slate-500 uppercase">Ministry of Investment</span>
                     </div>
                 </div>
                 <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                     <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400"><Award size={20} /></div>
                     <div>
                         <span className="block text-white font-bold">Kemenag</span>
                         <span className="text-xs text-slate-500 uppercase">Religious Affairs</span>
                     </div>
                 </div>
            </div>
          </div>

          {/* Right Column: Visual Data */}
          <div className="w-full xl:w-1/2 flex flex-col gap-6 reveal stagger-1">
            
             <div className="grid md:grid-cols-2 gap-6">
                {/* Radar Chart Panel */}
                <div className="glass-panel spotlight-card rounded-3xl p-6 flex flex-col items-center">
                    <h3 className="text-white font-bold mb-4 self-start flex items-center gap-2 text-sm uppercase tracking-wide">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                        Competency Matrix
                    </h3>
                    <div className="w-full h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
                        <PolarGrid stroke="#334155" strokeOpacity={0.5} />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name="Skill Level"
                            dataKey="A"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            fill="#3b82f6"
                            fillOpacity={0.3}
                        />
                        </RadarChart>
                    </ResponsiveContainer>
                    </div>
                </div>

                {/* Education Panel */}
                <div className="glass-panel spotlight-card rounded-3xl p-8 flex flex-col justify-center">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500 border border-blue-500/20 w-fit mb-6">
                        <GraduationCap size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">{EDUCATION.institution}</h3>
                    <p className="text-blue-400 text-sm font-medium mb-4">{EDUCATION.degree}</p>
                    <ul className="space-y-3">
                        {EDUCATION.details.slice(0, 3).map((detail, idx) => (
                        <li key={idx} className="text-sm text-slate-400 flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-slate-600 rounded-full"></span>
                            {detail}
                        </li>
                        ))}
                    </ul>
                </div>
             </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;