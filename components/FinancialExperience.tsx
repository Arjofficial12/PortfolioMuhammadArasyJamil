import React from 'react';
import FinancialChartBackground from './FinancialChartBackground';
import { TrendingUp, Activity, ShieldCheck, BarChart3, ArrowUpRight, Globe } from 'lucide-react';

const FinancialExperience: React.FC = () => {
  const marketStats = [
    { label: "XAU/USD", value: "2,345.10", change: "+1.2%", up: true },
    { label: "BTC/USD", value: "68,420.50", change: "+2.4%", up: true },
    { label: "IHSG", value: "7,250.22", change: "-0.5%", up: false },
    { label: "USD/IDR", value: "15,850.00", change: "+0.1%", up: false },
  ];

  return (
    <section id="finance" className="relative py-32 bg-black overflow-hidden border-t border-white/5">
      
      {/* Dynamic Background - Always visible for structure */}
      <div className="absolute inset-0 z-0">
         <FinancialChartBackground />
         {/* Overlay to fade charts into black at edges */}
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
         <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 reveal stagger-1">
            <div>
                <span className="text-emerald-500 font-bold tracking-widest text-xs mb-2 uppercase block flex items-center gap-2">
                    <Activity size={14} className="animate-pulse" />
                    Market Intelligence
                </span>
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-none">
                    Financial <span className="text-slate-600">Engineering.</span>
                </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm md:text-base leading-relaxed text-right md:text-left">
                Bridging 6+ years of independent market analysis with institutional-grade AI. 
                Creating the "OS" for automated decision making in Fintech.
            </p>
        </div>

        {/* Financial Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
            
            {/* Card 1: Algo Trading */}
            <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-emerald-500/50 hover:bg-emerald-900/10 transition-all group reveal stagger-2">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                    <TrendingUp size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Algorithmic Trading</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    Designed <strong>CryptoAI V2</strong>, a multi-agent system where autonomous AI agents (Analyst, Trader, Risk Manager) debate and execute trades 24/7 without emotional bias.
                </p>
                <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Python</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Pandas</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Agentic</span>
                </div>
            </div>

            {/* Card 2: Macro Analysis */}
            <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-blue-500/50 hover:bg-blue-900/10 transition-all group reveal stagger-3">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                    <Globe size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Macro Economics</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    Developed <strong>Garuda Sentinel</strong>, an Inflation EWS (Early Warning System) using Time-Series Forecasting to predict commodity price impacts for policy makers.
                </p>
                <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">SARIMA</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Prophet</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Econometrics</span>
                </div>
            </div>

            {/* Card 3: Risk & Fraud */}
            <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-red-500/50 hover:bg-red-900/10 transition-all group reveal stagger-4">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 text-red-400 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Fraud Detection</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    Built <strong>Garuda-AI</strong> for Fintech compliance, analyzing 65+ transaction features in milliseconds to flag anomalies (AML) with Explainable AI (SHAP).
                </p>
                <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">Scikit-learn</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">XGBoost</span>
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-300">CyberSec</span>
                </div>
            </div>

        </div>

        {/* Simulated Live Ticker */}
        <div className="mt-12 border-y border-white/10 bg-black/50 backdrop-blur-sm reveal stagger-4">
            <div className="flex overflow-hidden relative group">
                <div className="flex animate-marquee whitespace-nowrap py-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex gap-12 mx-4">
                            {marketStats.map((stat, idx) => (
                                <div key={`${i}-${idx}`} className="flex items-center gap-3 font-mono text-sm">
                                    <span className="text-slate-500 font-bold">{stat.label}</span>
                                    <span className="text-white">{stat.value}</span>
                                    <span className={`flex items-center ${stat.up ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {stat.up ? <ArrowUpRight size={14} /> : <ArrowUpRight size={14} className="rotate-180" />}
                                        {stat.change}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                {/* Vignette for ticker */}
                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent"></div>
                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent"></div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default FinancialExperience;