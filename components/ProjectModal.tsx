import React, { useEffect, useState } from 'react';
import { ProjectItem } from '../types';
import { X, ExternalLink, Github, Layers, ArrowRight, Cpu, TrendingUp, ShieldCheck, Database, Layout } from 'lucide-react';
import { useAudio } from './AudioEngine';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'tech' | 'impact'>('overview');
  const { playSound } = useAudio();

  useEffect(() => {
    if (project) {
      playSound('boot');
      setTimeout(() => setVisible(true), 50);
      setActiveTab('overview'); // Reset tab
      document.body.style.overflow = 'hidden';
    } else {
      setVisible(false);
      document.body.style.overflow = 'unset';
    }
  }, [project, playSound]);

  if (!project) return null;

  const handleLaunchDemo = () => {
      playSound('click');
      window.open('https://github.com/arasyjamil', '_blank'); // Placeholder: Connect to project.demoUrl
  };

  const handleViewSource = () => {
      playSound('click');
      window.open('https://github.com/arasyjamil', '_blank'); // Placeholder: Connect to project.repoUrl
  };

  const renderTabContent = () => {
      switch(activeTab) {
          case 'tech':
              return (
                  <div className="animate-fade-in-up">
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">System Architecture</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                              <div className="flex items-center gap-2 mb-2 text-blue-400 font-bold text-sm">
                                  <Database size={16} /> Backend & Data
                              </div>
                              <p className="text-slate-400 text-sm">
                                  {project.techStack.filter(t => ['Python', 'FastAPI', 'PostgreSQL', 'Vector DB', 'SQL'].some(k => t.includes(k))).join(', ') || 'Custom Backend'}
                              </p>
                          </div>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                              <div className="flex items-center gap-2 mb-2 text-purple-400 font-bold text-sm">
                                  <Cpu size={16} /> AI & Processing
                              </div>
                              <p className="text-slate-400 text-sm">
                                  {project.techStack.filter(t => ['AI', 'LLM', 'TensorFlow', 'Agentic', 'RAG'].some(k => t.includes(k))).join(', ') || 'Logic Core'}
                              </p>
                          </div>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                              <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold text-sm">
                                  <Layout size={16} /> Frontend Interface
                              </div>
                              <p className="text-slate-400 text-sm">
                                  {project.techStack.filter(t => ['React', 'Next.js', 'Tailwind', 'Flutter'].some(k => t.includes(k))).join(', ') || 'User Interface'}
                              </p>
                          </div>
                          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                              <div className="flex items-center gap-2 mb-2 text-amber-400 font-bold text-sm">
                                  <ShieldCheck size={16} /> Security & Infra
                              </div>
                              <p className="text-slate-400 text-sm">
                                  Docker, OAuth2.0, Rate Limiting, Cloud Deployment
                              </p>
                          </div>
                      </div>
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Technical Challenges</h4>
                      <p className="text-slate-300 text-sm leading-relaxed mb-4">
                          {project.details?.challenge}
                      </p>
                  </div>
              );
          case 'impact':
              return (
                  <div className="animate-fade-in-up">
                       <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">Business Value & ROI</h4>
                       <div className="space-y-4">
                           <div className="flex items-start gap-4">
                               <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-400 mt-1">
                                   <TrendingUp size={20} />
                               </div>
                               <div>
                                   <h5 className="text-white font-bold mb-1">Operational Efficiency</h5>
                                   <p className="text-slate-400 text-sm">Automated complex workflows reducing manual processing time by approximately 40-60%.</p>
                               </div>
                           </div>
                           <div className="flex items-start gap-4">
                               <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 mt-1">
                                   <ShieldCheck size={20} />
                               </div>
                               <div>
                                   <h5 className="text-white font-bold mb-1">Compliance & Risk</h5>
                                   <p className="text-slate-400 text-sm">Ensured 100% adherence to regulatory standards (Ministry/OSS) through automated validation logic.</p>
                               </div>
                           </div>
                           <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-blue-500/20 p-4 rounded-xl mt-4">
                               <p className="text-slate-300 text-sm italic">
                                   "This solution directly contributed to faster NIB issuance and clearer market insights."
                               </p>
                           </div>
                       </div>
                  </div>
              );
          case 'overview':
          default:
              return (
                  <div className="animate-fade-in-up">
                        <div className="relative pl-6 border-l border-blue-500/50 mb-8">
                            <h4 className="text-white font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wide">
                                The Solution
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed">{project.details?.solution}</p>
                        </div>
                        
                        <div className="bg-white/[0.03] p-6 rounded-xl border border-white/5">
                            <h4 className="text-slate-500 font-bold mb-4 text-xs uppercase tracking-widest border-b border-white/5 pb-2">Key Features</h4>
                            <ul className="grid grid-cols-1 gap-3">
                                {project.details?.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 group/item">
                                        <ArrowRight size={14} className="mt-1 text-blue-500 shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                  </div>
              );
      }
  }

  return (
    <div className={`fixed inset-0 z-[1000] flex items-center justify-center p-4 transition-all duration-300 ${visible ? 'backdrop-blur-md bg-black/80' : 'backdrop-blur-none bg-transparent pointer-events-none'}`}>
      
      {/* Overlay click to close */}
      <div className="absolute inset-0" onClick={() => { playSound('click'); onClose(); }}></div>

      <div 
        className={`relative w-full max-w-5xl bg-[#050505] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[85vh] transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${visible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10'}`}
      >
        
        {/* Close Button */}
        <button 
          onClick={() => { playSound('click'); onClose(); }}
          className="absolute top-4 right-4 z-50 p-2 bg-black/50 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left Side: Visual/Context (Static Sidebar) */}
        <div className="w-full md:w-1/3 bg-[#0a0a0a] border-r border-white/5 relative p-8 flex flex-col justify-between overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 to-transparent"></div>
            
            <div className="relative z-10">
                <div className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest mb-6 border border-blue-500/30 self-start px-3 py-1 bg-blue-900/20 inline-flex items-center gap-2 rounded-full">
                   <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                   {project.status}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-none tracking-tight">{project.title}</h2>
                <p className="text-slate-400 text-sm font-medium leading-relaxed border-l-2 border-slate-700 pl-4">
                    {project.subtitle}
                </p>
            </div>

            <div className="relative z-10 space-y-3 mt-8">
                 <button 
                    onClick={handleLaunchDemo}
                    className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-blue-500/25"
                >
                    <ExternalLink size={16} /> Launch Demo
                </button>
                <button 
                    onClick={handleViewSource}
                    className="w-full bg-white/5 text-white font-bold py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border border-white/10 text-sm"
                >
                    <Github size={16} /> View Source
                </button>
            </div>
        </div>

        {/* Right Side: Tabbed Content */}
        <div className="w-full md:w-2/3 flex flex-col bg-[#050505] relative">
            
            {/* Tabs */}
            <div className="flex border-b border-white/5 px-8 pt-6 gap-8 overflow-x-auto">
                <button 
                    onClick={() => { playSound('click'); setActiveTab('overview'); }}
                    className={`pb-4 text-sm font-bold tracking-wide transition-all border-b-2 ${activeTab === 'overview' ? 'text-white border-blue-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
                >
                    Overview
                </button>
                <button 
                    onClick={() => { playSound('click'); setActiveTab('tech'); }}
                    className={`pb-4 text-sm font-bold tracking-wide transition-all border-b-2 ${activeTab === 'tech' ? 'text-white border-purple-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
                >
                    Architecture
                </button>
                <button 
                    onClick={() => { playSound('click'); setActiveTab('impact'); }}
                    className={`pb-4 text-sm font-bold tracking-wide transition-all border-b-2 ${activeTab === 'impact' ? 'text-white border-emerald-500' : 'text-slate-500 border-transparent hover:text-slate-300'}`}
                >
                    Business Impact
                </button>
            </div>

            {/* Scrollable Content Area */}
            <div className="flex-grow overflow-y-auto p-8 md:p-10 custom-scrollbar">
                {renderTabContent()}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-[#0a0a0a] flex justify-between items-center text-[10px] text-slate-600 font-mono uppercase">
                <span>Confidential - Project {project.id.toUpperCase()}</span>
                <span>Arasy Jamil © {new Date().getFullYear()}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;