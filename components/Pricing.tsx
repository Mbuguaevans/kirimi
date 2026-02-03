
import React from 'react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-primary relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent-blue/10 blur-[150px] -z-10 rounded-full"></div>
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black font-serif text-white mb-4 text-glow">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">Choose the plan that fits your analysis needs. Instant activation via M-Pesa Express.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly */}
          <div className="bg-white/5 border border-white/10 p-10 rounded-3xl flex flex-col group hover:bg-white/[0.08] transition-all duration-500">
            <h3 className="text-white text-xl font-black mb-1">Standard Monthly</h3>
            <p className="text-slate-500 text-sm mb-6">Perfect for recreational bettors.</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-slate-400 text-lg font-bold">KES</span>
              <span className="text-white text-6xl font-black tracking-tight">500</span>
              <span className="text-slate-500 font-medium">/mo</span>
            </div>
            <ul className="space-y-4 mb-10 flex-1">
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-accent-blue">✓</span> Full KPL Data Dashboard
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-accent-blue">✓</span> Daily Predictions (Email)
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <span className="text-accent-blue">✓</span> Match Probability Tables
              </li>
            </ul>
            <button className="w-full bg-white/10 hover:bg-white/20 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]">
              Pay with M-Pesa
            </button>
          </div>

          {/* Annual */}
          <div className="bg-accent-blue/10 border-2 border-accent-blue p-10 rounded-3xl flex flex-col relative transform md:scale-105 shadow-2xl shadow-blue-500/10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-blue text-white text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase">Popular Choice</div>
            <h3 className="text-white text-xl font-black mb-1">Pro Annual</h3>
            <p className="text-blue-200 text-sm mb-6">For serious analysts & scouts.</p>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-blue-300 text-lg font-bold">KES</span>
              <span className="text-white text-6xl font-black tracking-tight">4,500</span>
              <span className="text-blue-300 font-medium">/yr</span>
            </div>
            <ul className="space-y-4 mb-10 flex-1 text-sm">
              <li className="flex items-center gap-3 text-white">
                <span className="text-accent-blue">✓</span> Everything in Monthly
              </li>
              <li className="flex items-center gap-3 text-white font-bold text-accent-green">
                <span className="text-accent-green">✓</span> 25% Savings (Save KES 1,500)
              </li>
              <li className="flex items-center gap-3 text-white">
                <span className="text-accent-blue">✓</span> Scouting & Recruitment Tools
              </li>
              <li className="flex items-center gap-3 text-white">
                <span className="text-accent-blue">✓</span> Exportable Data (CSV/Excel)
              </li>
            </ul>
            <button className="w-full bg-accent-blue hover:bg-blue-600 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 active:scale-95">
              Pay with M-Pesa Express
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
