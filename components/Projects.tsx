import React, { useRef, useState } from 'react';
import { PROJECTS } from '../constants';
import { ProjectItem } from '../types';
import { ArrowUpRight, FolderGit2, Star } from 'lucide-react';
import ProjectModal from './ProjectModal';
import { useAudio } from './AudioEngine';

// 3D Tilt Wrapper for Project Cards with Holographic Sheen
const ProjectCard3D: React.FC<{ children: React.ReactNode; index: number; onClick: () => void }> = ({ children, index, onClick }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { playSound } = useAudio();

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Intensity of tilt
        const rotateX = ((y - centerY) / centerY) * -3; 
        const rotateY = ((x - centerX) / centerX) * 3;

        cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        
        // Dynamic Lighting
        cardRef.current.style.setProperty('--mouse-x', `${x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${y}px`);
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
            onMouseEnter={() => playSound('hover')}
            onClick={() => { playSound('click'); onClick(); }}
            className="sticky top-24 min-h-[500px] w-full rounded-[2.5rem] overflow-hidden border border-white/10 bg-[#080808] shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] transition-all duration-500 group will-change-transform cursor-pointer"
            style={{
                marginTop: `${index * 40}px`,
                transformStyle: 'preserve-3d'
            }}
        >
            {/* Holographic Sheen Layer */}
            <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgba(255,255,255,0.4),transparent_50%)]"></div>
            
            {children}
        </div>
    );
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="bg-[#050505] pt-32 pb-48 relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute top-[20%] right-0 w-[800px] h-[800px] bg-gradient-to-b from-blue-900/10 to-purple-900/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <div className="container mx-auto px-6 mb-24 relative z-10">
        <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-600">
          Selected Work.
        </h2>
        <div className="flex flex-col md:flex-row gap-6 md:items-end justify-between max-w-4xl">
             <p className="text-xl text-slate-400 font-light leading-relaxed">
                A showcase of high-stakes engineering and financial intelligence systems. <br/>
                <span className="text-white">Proprietary algorithms, Enterprise RAG, and Agentic workflows.</span>
             </p>
             <div className="h-px bg-white/20 flex-grow mb-2 hidden md:block"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col gap-32">
            {PROJECTS.map((project, index) => (
                <ProjectCard3D key={project.id} index={index} onClick={() => setSelectedProject(project)}>
                    <div className="h-full grid lg:grid-cols-5 relative z-10" style={{ transform: 'translateZ(20px)' }}>
                        {/* Text Side */}
                        <div className="lg:col-span-2 p-8 md:p-12 flex flex-col justify-between order-2 lg:order-1 bg-[#0a0a0a]">
                            <div>
                                <div className="flex items-center justify-between mb-8">
                                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-blue-500/30 transition-colors">
                                        <FolderGit2 size={24} className="text-slate-300 group-hover:text-blue-400" />
                                    </div>
                                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent-400 border border-accent-500/20 px-3 py-1 rounded-full bg-accent-500/5 shadow-[0_0_10px_rgba(245,158,11,0.1)]">
                                        {project.status}
                                    </span>
                                </div>
                                
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all duration-500">
                                    {project.title}
                                </h3>
                                <p className="text-lg text-blue-400 mb-6 font-medium">
                                    {project.subtitle}
                                </p>
                                <p className="text-slate-400 leading-relaxed mb-8 text-sm md:text-base font-light">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.techStack.map(tech => (
                                        <span key={tech} className="px-3 py-1 rounded-md text-xs font-medium text-slate-300 bg-white/5 border border-white/5 hover:border-white/20 transition-colors cursor-default">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <button className="group/btn relative inline-flex items-center gap-3 text-white font-bold tracking-wide hover:text-blue-400 transition-colors pointer-events-none">
                                    <span className="border-b border-white/20 pb-1 group-hover/btn:border-blue-400 transition-colors">View Case Study</span>
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:text-white transition-all duration-300 group-hover/btn:rotate-45">
                                        <ArrowUpRight size={14} />
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Visual Side */}
                        <div className="lg:col-span-3 relative order-1 lg:order-2 min-h-[300px] overflow-hidden bg-gradient-to-br from-[#111] to-black border-l border-white/5 group-hover:border-white/10 transition-colors">
                             {/* Abstract Geometric Visualization */}
                             <div className="absolute inset-0 flex items-center justify-center opacity-40 transition-transform duration-1000 group-hover:scale-105">
                                 {index === 0 && (
                                     <div className="relative w-full h-full flex items-center justify-center">
                                         <div className="absolute w-[400px] h-[400px] border-[1px] border-blue-500/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                                         <div className="absolute w-[300px] h-[300px] border-[1px] border-dashed border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                                         <div className="w-32 h-32 bg-blue-500/20 blur-[50px] rounded-full"></div>
                                         <div className="absolute text-[150px] font-bold text-white/5 select-none tracking-tighter">DATA</div>
                                     </div>
                                 )}
                                 {index === 1 && (
                                     <div className="relative w-full h-full bg-grid-white/[0.05]">
                                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rotate-45 backdrop-blur-sm border border-emerald-500/20"></div>
                                         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rotate-12 backdrop-blur-sm border border-emerald-500/30"></div>
                                     </div>
                                 )}
                                 {index === 2 && (
                                     <div className="flex gap-4 group-hover:gap-12 transition-all duration-1000">
                                         <div className="w-24 h-64 bg-gradient-to-t from-purple-900/50 to-transparent rounded-full blur-md"></div>
                                         <div className="w-24 h-64 bg-gradient-to-t from-blue-900/50 to-transparent rounded-full blur-md translate-y-12"></div>
                                         <div className="w-24 h-64 bg-gradient-to-t from-pink-900/50 to-transparent rounded-full blur-md"></div>
                                     </div>
                                 )}
                                 {index === 3 && (
                                     <div className="w-full h-full flex items-center justify-center">
                                         <div className="w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-black to-black animate-pulse-slow"></div>
                                         <Star size={100} className="text-amber-500/20 absolute animate-spin-slow" />
                                     </div>
                                 )}
                             </div>
                             
                             {/* Overlay Pattern */}
                             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
                             
                             {/* Badge Overlay */}
                             <div className="absolute bottom-8 right-8 bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 text-xs font-mono text-slate-400 shadow-xl group-hover:scale-105 transition-transform">
                                 Confidential Data • {new Date().getFullYear()}
                             </div>
                        </div>
                    </div>
                </ProjectCard3D>
            ))}
        </div>
      </div>
      
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

export default Projects;