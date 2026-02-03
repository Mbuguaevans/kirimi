
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Active Subscribers', value: '500+', icon: '👥', color: 'text-blue-500' },
    { label: 'Historical Accuracy', value: '85%', icon: '📈', color: 'text-green-500' },
    { label: 'Tactical Reports', value: 'Weekly', icon: '📝', color: 'text-purple-500' },
    { label: 'Data Points', value: '1.2M+', icon: '⚽', color: 'text-yellow-500' },
  ];

  return (
    <section className="relative -mt-16 z-20 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-[#1a1f2e] border border-white/5 p-6 rounded-2xl shadow-2xl transform hover:-translate-y-1 transition-transform">
          <div className="text-3xl mb-2">{stat.icon}</div>
          <div className={`text-2xl md:text-3xl font-black text-white mb-1`}>{stat.value}</div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{stat.label}</div>
        </div>
      ))}
    </section>
  );
};

export default Stats;
