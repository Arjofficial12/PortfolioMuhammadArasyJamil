import React from 'react';
import CodeWindow from './CodeWindow';

const TECH_STACK_ROW_1 = [
  "Python", "TensorFlow", "PyTorch", "OpenAI API", "LangChain", "Hugging Face", "CUDA", "Pandas", "NumPy", "Scikit-learn"
];

const TECH_STACK_ROW_2 = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Docker", "Kubernetes", "AWS Lambda", "Google Cloud Platform"
];

const TechStack: React.FC = () => {
  return (
    <section className="py-24 bg-black border-b border-white/5 relative overflow-hidden flex flex-col gap-12">
      
      {/* Background Data Stream Effect */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Left: Text & Marquees */}
          <div className="flex flex-col gap-8 order-2 lg:order-1">
             <div className="space-y-2">
                 <h2 className="text-3xl md:text-4xl font-bold text-white">Engineering Stack</h2>
                 <p className="text-slate-400">
                     A diverse toolkit enabling end-to-end development, from <span className="text-blue-400">Neural Networks</span> to <span className="text-accent-400">Interactive UIs</span>.
                 </p>
             </div>

             {/* Row 1: AI & Data (Moving Left) */}
              <div className="relative flex overflow-hidden group w-full mask-image-gradient">
                <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex gap-4 mx-2">
                            {TECH_STACK_ROW_1.map((tech) => (
                                <div 
                                    key={`${i}-${tech}`} 
                                    className="px-4 py-2 rounded-lg bg-blue-950/20 border border-blue-500/20 text-blue-300 font-mono text-xs tracking-wider uppercase hover:bg-blue-500 hover:text-white hover:border-blue-400 transition-all cursor-default"
                                >
                                    {tech}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
              </div>

              {/* Row 2: Web & Cloud (Moving Right) */}
              <div className="relative flex overflow-hidden group w-full mask-image-gradient">
                <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]" style={{ animationDirection: 'reverse' }}>
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex gap-4 mx-2">
                            {TECH_STACK_ROW_2.map((tech) => (
                                <div 
                                    key={`${i}-${tech}`} 
                                    className="px-4 py-2 rounded-lg bg-slate-900/40 border border-white/10 text-slate-400 font-mono text-xs tracking-wider uppercase hover:bg-white hover:text-black transition-all cursor-default"
                                >
                                    {tech}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
              </div>
          </div>

          {/* Right: Code Simulation */}
          <div className="order-1 lg:order-2 perspective-1000">
               <div className="transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-700">
                  <CodeWindow />
               </div>
          </div>
      </div>

    </section>
  );
};

export default TechStack;