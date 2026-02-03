
import React from 'react';

const DashboardPreview: React.FC = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black font-serif mb-6">Built for the Data-First Coach</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Our dashboard provides unparalleled depth into the Kenyan Premier League and global competitions.
        </p>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-[#16213b] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          <div className="flex items-center gap-2 p-4 border-b border-white/5 bg-primary-dark">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="ml-4 px-4 py-1 bg-white/5 rounded-lg text-[10px] text-slate-500 font-mono">analytics.dcakenya.com/dashboard</div>
          </div>
          <img 
            src="eghj.png"
            alt="DCA Analytics Dashboard"
            className="w-full h-auto grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
