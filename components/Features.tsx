
import React from 'react';

const Features: React.FC = () => {
  const items = [
    { title: 'Predictive Models', desc: 'Poisson-based probabilities for over 50 leagues, including the KPL.', icon: '🎯' },
    { title: 'Heatmaps', desc: 'Visualize player and team movements for every match.', icon: '🗺️' },
    { title: 'Scouting Tools', desc: 'Identify undervalued players with our "Progressive Carries" metric.', icon: '🔭' },
    { title: 'M-Pesa Integration', desc: 'Easy subscription management with the largest mobile network in Kenya.', icon: '📱' },
    { title: 'Weekly PDFs', desc: 'Detailed PDF reports delivered to your inbox every Friday morning.', icon: '📧' },
    { title: 'API Access', desc: 'Direct access to raw data feeds for developers and advanced analysts.', icon: '⚡' },
  ];

  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative group rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-square">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvkxRqxTu2inwlplbmrJKnMsI8ADHdvtJ1GFJIMgNNravhjvUIc78aula0e39A-m5PfZPId3V7jySiii8_geL2K_Ms9cgU0tJJdSMlKvmI1LogwA9pZC94C5Cxk1nYe8Kv1BBZjWlXdUerQ-r5kRPF43ho_Nng1DEeKgizi-L3BDHYJ3qjdiEZKIfYNyuyMq7yYhFAQfztkOE-LU-HS0pUyo6y0SbkFk5aaN7Liux80HCWs1ViO1MVuZCQdQINwuar6CnnDK-iCqXQ" 
            alt="Tactical Pitch Analysis"
            className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
          <div className="absolute bottom-8 left-8">
            <h3 className="text-2xl font-black text-white mb-2">Tactical Engine v2.0</h3>
            <p className="text-slate-300 text-sm">Real-time pitch mapping for local matches.</p>
          </div>
        </div>

        <div>
          <h2 className="text-4xl font-black font-serif mb-8">Professional Analysis <br/> <span className="text-accent-blue">Simplified.</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {items.map((item, i) => (
              <div key={i} className="group">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform origin-left">{item.icon}</div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-accent-blue transition-colors">{item.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
