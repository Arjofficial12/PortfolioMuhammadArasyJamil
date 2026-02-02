import React, { useState, useEffect } from 'react';
import { X, Code, Zap, Briefcase, ArrowRight, CheckCircle2, Calendar, MessageSquare } from 'lucide-react';
import { useAudio } from './AudioEngine';

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HireMeModal: React.FC<HireMeModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'selection' | 'details' | 'success'>('selection');
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const { playSound } = useAudio();

  // Reset state when opening
  useEffect(() => {
    if (isOpen) {
      setStep('selection');
      setSelectedType(null);
      playSound('boot');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen, playSound]);

  const engagementTypes = [
    {
      id: 'project',
      icon: <Code size={32} />,
      title: 'Engineering Project',
      desc: 'Full-stack development, AI integration, or MVP build.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'consult',
      icon: <Zap size={32} />,
      title: 'Expert Consultation',
      desc: 'Architecture review, AI strategy, or technical audit.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      id: 'team',
      icon: <Briefcase size={32} />,
      title: 'Team Augmentation',
      desc: 'Long-term contract or leadership role.',
      color: 'from-emerald-500 to-green-500'
    }
  ];

  const handleSelect = (id: string) => {
    playSound('click');
    setSelectedType(id);
    setStep('details');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('success');
    setStep('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[500px] animate-fade-in-up">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-white/5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Left Side: Visual/Context */}
        <div className="w-full md:w-1/3 bg-slate-900/50 relative p-8 flex flex-col justify-between overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-900/20 to-black/80 pointer-events-none"></div>
             
             <div className="relative z-10">
                 <h2 className="text-3xl font-bold text-white mb-2">Initiate<br/>Protocol</h2>
                 <p className="text-slate-400 text-sm">Select your engagement vector.</p>
             </div>

             <div className="relative z-10 space-y-4 mt-8 md:mt-0">
                 <div className="flex items-center gap-3 text-xs text-slate-300">
                     <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                         <Calendar size={14} />
                     </div>
                     <div>
                         <p className="font-bold">Availability</p>
                         <p className="text-slate-500">Open for Q4 2024</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-3 text-xs text-slate-300">
                     <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                         <MessageSquare size={14} />
                     </div>
                     <div>
                         <p className="font-bold">Response Time</p>
                         <p className="text-slate-500">Within 24 Hours</p>
                     </div>
                 </div>
             </div>
        </div>

        {/* Right Side: Interaction */}
        <div className="w-full md:w-2/3 p-8 bg-black">
            
            {step === 'selection' && (
                <div className="h-full flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-white mb-6">How can I help you?</h3>
                    <div className="grid gap-4">
                        {engagementTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => handleSelect(type.id)}
                                onMouseEnter={() => playSound('hover')}
                                className="group relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] text-left transition-all hover:scale-[1.02] overflow-hidden"
                            >
                                <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${type.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${type.color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                                        {type.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white group-hover:text-blue-200 transition-colors">{type.title}</h4>
                                        <p className="text-sm text-slate-500">{type.desc}</p>
                                    </div>
                                    <ArrowRight className="ml-auto text-slate-600 group-hover:text-white transition-colors" />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {step === 'details' && (
                <div className="h-full flex flex-col animate-fade-in-up">
                    <div className="flex items-center gap-2 mb-6 cursor-pointer text-slate-500 hover:text-white transition-colors" onClick={() => setStep('selection')}>
                        <ArrowRight className="rotate-180" size={16} /> <span>Back</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-6">
                        {engagementTypes.find(t => t.id === selectedType)?.title} Request
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-4 flex-grow">
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="Name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none w-full" required />
                            <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none w-full" required />
                        </div>
                        <input type="text" placeholder="Company / Organization" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none w-full" />
                        <textarea rows={4} placeholder="Tell me about the project scope, timeline, and budget..." className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:outline-none w-full resize-none" required></textarea>
                        
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-500/25 mt-auto flex items-center justify-center gap-2">
                            Send Brief <ArrowRight size={18} />
                        </button>
                    </form>
                </div>
            )}

            {step === 'success' && (
                <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in-up">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-6">
                        <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Transmission Received</h3>
                    <p className="text-slate-400 max-w-xs mb-8">
                        I've received your briefing. I'll review the data and establish a connection within 24 hours.
                    </p>
                    <button onClick={onClose} className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-colors">
                        Return to Portfolio
                    </button>
                </div>
            )}

        </div>

      </div>
    </div>
  );
};

export default HireMeModal;