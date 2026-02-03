
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Stadium Photo */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.25]" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2000")' }}
      ></div>
      
      {/* Overlay Pattern */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDvRytgNtQOsTPyOLyZLoZODQFoA2dh-smtvLjwJ7OUovIY4mNjr3LawxEVuOEIC2WkI_o62uLenoy8bda7zKe4AA_bCM6R1_ya9W0WVG0obZXNWxCrhupcgoIpPG6bBvxsliYaiMAlNAKwPpUS3VhOO4MZtf8plS2-2qWlKQZaxUYTEw0lghB-_ZJ7oidvDouCTmBpeEgJWqHwSk7OTpb1gVP9DD4n49DiTayHzBZnbFshjp-R2yBXfoHCCE5bORueXnf5UQJtN60a")' }}
      ></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8 animate-bounce">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-green-400">Live KPL Data Feed Active</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black font-serif text-white mb-8 leading-[1.1] tracking-tight text-glow">
          Kenya's Most Accurate <br/> 
          <span className="text-accent-blue">Football Analytics</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
          Leverage pro-grade data, predictive models, and tactical heatmaps used by professional scouts and top-tier coaches.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-12">
          <div className="w-full relative group">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white focus:outline-none focus:ring-2 focus:ring-accent-blue transition-all"
            />
          </div>
          <button className="w-full sm:w-auto bg-accent-blue hover:bg-blue-600 text-white font-black px-12 py-4 rounded-full transition-all shadow-xl shadow-blue-500/40 whitespace-nowrap">
            Analyze Now
          </button>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 text-slate-400 font-bold text-sm uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
            85% Accuracy
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
            M-Pesa Express
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-accent-green" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
            Weekly Reports
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
