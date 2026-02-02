import React, { useState } from 'react';
import { Mail, Linkedin, MapPin, CheckCircle2, Loader2, ArrowRight, Calendar, Video } from 'lucide-react';
import { PROFILE } from '../constants';
import Globe3D from './Globe3D';
import { useAudio } from './AudioEngine';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const { playSound } = useAudio();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('click');
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      playSound('success');
      // Reset after 3 seconds
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  const openHireModal = () => {
      playSound('click');
      window.dispatchEvent(new CustomEvent('open-hire-modal'));
  };

  return (
    <footer id="contact" className="bg-[#020202] text-white pt-32 pb-12 relative overflow-hidden border-t border-white/5">
      
      {/* Globe Background - Interactive */}
      <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-20 pointer-events-auto mix-blend-screen z-0">
         <Globe3D />
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-blue-900/10 to-transparent pointer-events-none z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-20 mb-24">
          
          {/* Left Side: Contact Info & Calendar */}
          <div className="lg:w-1/2 reveal">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
              Let's Engineer <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-accent-400">The Future.</span>
            </h2>
            <p className="text-xl text-slate-400 mb-12 max-w-lg font-light leading-relaxed">
              Open for <strong className="text-white">Enterprise AI Consultation</strong>, <strong className="text-white">High-Stakes Development</strong>, and Strategic Partnerships.
            </p>
            
            {/* Direct Contact Links */}
            <div className="space-y-8 mb-12">
              <a 
                href={`mailto:${PROFILE.email}`} 
                onMouseEnter={() => playSound('hover')}
                className="flex items-center gap-6 group w-fit"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <Mail size={28} className="text-slate-300 group-hover:text-white" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Email Address</p>
                    <span className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{PROFILE.email}</span>
                </div>
              </a>

              <a 
                href={PROFILE.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                onMouseEnter={() => playSound('hover')}
                className="flex items-center gap-6 group w-fit"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0077b5] group-hover:border-[#0077b5] group-hover:scale-110 transition-all duration-300 shadow-lg">
                  <Linkedin size={28} className="text-slate-300 group-hover:text-white" />
                </div>
                <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Professional Network</p>
                    <span className="text-2xl font-bold text-white group-hover:text-[#0077b5] transition-colors">LinkedIn Profile</span>
                </div>
              </a>
            </div>

            {/* Quick Schedule Card */}
            <div 
                className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md max-w-md group hover:bg-white/10 transition-colors cursor-pointer" 
                onClick={openHireModal}
            >
                <div className="flex items-center gap-4 mb-3">
                    <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                        <Calendar size={20} />
                    </div>
                    <span className="font-bold text-white">Schedule a Discovery Call</span>
                </div>
                <p className="text-slate-400 text-sm mb-4">Book a 30-min strategy session to discuss your architecture or AI needs.</p>
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
                    View Calendar Availability <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
            </div>
          </div>

          {/* Right Side: Luxury Form */}
          <div className="lg:w-1/2 reveal">
             <div className="bg-white/[0.02] backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] shadow-[0_0_60px_-15px_rgba(0,0,0,0.8)] relative group">
                
                {/* Glowing border effect */}
                <div className="absolute inset-0 rounded-[2.5rem] border border-blue-500/0 group-hover:border-blue-500/20 transition-colors pointer-events-none"></div>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-accent-500 rounded-[2.6rem] blur opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none"></div>

                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                        <span className="w-2 h-8 bg-accent-500 rounded-full"></span>
                        Initiate Request
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500 bg-black/50 px-3 py-1 rounded-full border border-white/5">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        SYSTEM READY
                    </div>
                </div>

                <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                            <input 
                            type="text" 
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:bg-blue-900/10 transition-all font-medium"
                            placeholder="John Doe"
                            onFocus={() => playSound('typing')}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                            <input 
                            type="email" 
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:bg-blue-900/10 transition-all font-medium"
                            placeholder="john@company.com"
                            onFocus={() => playSound('typing')}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Subject</label>
                        <select 
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 focus:bg-blue-900/10 transition-all font-medium appearance-none cursor-pointer"
                            onFocus={() => playSound('typing')}
                        >
                            <option>Partnership Proposal</option>
                            <option>Project Inquiry</option>
                            <option>Consultation Request</option>
                            <option>Speaking Opportunity</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Message Detail</label>
                        <textarea 
                            rows={4} 
                            required
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:bg-blue-900/10 transition-all font-medium resize-none"
                            placeholder="Describe your project goals and timeline..."
                            onFocus={() => playSound('typing')}
                        ></textarea>
                    </div>

                    <button 
                        type="submit"
                        disabled={formState !== 'idle'}
                        onMouseEnter={() => playSound('hover')}
                        className={`w-full font-bold py-5 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex items-center justify-center gap-3 text-lg overflow-hidden relative group/btn ${
                            formState === 'success' ? 'bg-emerald-600 text-white' : 'bg-white text-black hover:bg-slate-200'
                        }`}
                    >
                        {formState === 'idle' && (
                            <>
                                <span className="relative z-10">Send Transmission</span> 
                                <ArrowRight size={20} className="relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                            </>
                        )}
                        {formState === 'submitting' && (
                            <><Loader2 size={20} className="animate-spin" /> Processing...</>
                        )}
                        {formState === 'success' && (
                            <><CheckCircle2 size={20} /> Request Received</>
                        )}
                    </button>
                </form>
             </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
             <span>System Operational • {new Date().getFullYear()}</span>
          </div>
          <p className="font-mono text-xs">MUHAMMAD ARASY JAMIL • JAKARTA / GLOBAL</p>
        </div>
      </div>
    </footer>
  );
};

export default Contact;