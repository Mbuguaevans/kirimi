
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 md:px-12 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 group cursor-pointer">
        <div className="bg-accent-blue p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
           <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
           </svg>
        </div>
        <h1 className="text-2xl font-black font-serif text-white tracking-tight">DCA</h1>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <a href="#" className="text-sm font-semibold hover:text-accent-blue transition-colors">Home</a>
        <a href="#features" className="text-sm font-semibold hover:text-accent-blue transition-colors">Features</a>
        <a href="#pricing" className="text-sm font-semibold hover:text-accent-blue transition-colors">Pricing</a>
        <a href="#ai-assistant" className="text-sm font-semibold text-accent-blue hover:text-blue-400 transition-colors">AI Insights</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden sm:block text-sm font-bold hover:text-accent-blue px-4 py-2 transition-colors">Login</button>
        <button className="bg-accent-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-blue-500/30">
          Get Started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
