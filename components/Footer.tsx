
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0f1923] pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* CTA Banner */}
        <div className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center mb-24 group">
          <div 
            className="absolute inset-0 bg-cover bg-center brightness-[0.3] group-hover:scale-110 transition-transform duration-[3s]" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBk1kFFRYetQwVK9H18t3X7ZlmUGxHq-Aw6MTh21DBRZ6vPJVaVs4mWV9Gq2WBpY6qRu-elU5Ycwk7nlECGfToUYv_AYO1U1vwRUx7Jr_99a9423D053FqBqtvSdv31oW4bxMzSFkwePoPpGYixdHaoK_atVE1E6MHW7fi1zt2Nq3ftSzlSxVj4MDoS3-pwjXk6oF4UbwC2gXFs54TuCntcGhgj_jpnBoPzP0gRYtGdUbvZOWyNiRhqkCFWEQLJi7hXoNGGloLA37d_")' }}
          ></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black font-serif text-white mb-6">Master the Game Today.</h2>
            <p className="text-slate-300 max-w-xl mx-auto mb-10 text-lg">Join 500+ fans and experts getting ahead with DCA's pro-grade football intelligence.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" placeholder="Your best email" className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-slate-500 focus:outline-none" />
              <button className="bg-accent-blue hover:bg-blue-600 text-white font-black px-10 py-4 rounded-full transition-all shadow-xl shadow-blue-500/30">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left border-b border-white/5 pb-16 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <div className="bg-accent-blue p-1.5 rounded-lg">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h1 className="text-2xl font-black font-serif text-white">DCA</h1>
            </div>
            <p className="text-slate-500 max-w-sm mx-auto md:mx-0 leading-relaxed">
              Kenya's definitive source for professional-grade football analytics. Empowering bettors, coaches, and enthusiasts with real-time data.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Platform</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-semibold">
              <li><a href="#" className="hover:text-accent-blue transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">Tactical Dashboard</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">API for Developers</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">KPL Match Center</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase text-xs tracking-widest mb-6">Connect</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-semibold">
              <li><a href="#" className="hover:text-accent-blue transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">Twitter (X)</a></li>
              <li><a href="#" className="hover:text-accent-blue transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center text-slate-600 text-[10px] font-bold uppercase tracking-widest">
          &copy; 2024 Data Crunch Analytics Kenya. Powered by Gemini Tactical Intelligence.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
