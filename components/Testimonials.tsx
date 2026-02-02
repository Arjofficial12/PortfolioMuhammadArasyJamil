import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-black border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Trusted by Leaders</h2>
            <p className="text-slate-400">
                Feedback from collaborators in Government, Tech Ecosystems, and Enterprise.
            </p>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative w-full overflow-hidden mask-image-gradient">
         {/* Gradient Masks */}
         <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10"></div>
         <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10"></div>

         <div className="flex w-max animate-marquee gap-8 hover:[animation-play-state:paused]">
             {[...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS].map((item, index) => (
                 <div key={`${item.id}-${index}`} className="w-[400px] glass-panel p-8 rounded-3xl flex flex-col justify-between shrink-0 hover:bg-white/[0.04] transition-colors">
                     <Quote size={32} className="text-blue-500 mb-6 opacity-50" />
                     <p className="text-slate-300 text-lg leading-relaxed mb-8 font-light">
                         "{item.content}"
                     </p>
                     <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800"></div>
                         <div>
                             <p className="font-bold text-white">{item.name}</p>
                             <p className="text-xs text-slate-500 uppercase tracking-wide">{item.role}, {item.company}</p>
                         </div>
                     </div>
                 </div>
             ))}
         </div>
      </div>
    </section>
  );
};

export default Testimonials;