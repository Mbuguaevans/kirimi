
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Otieno J.",
      role: "Premium Subscriber",
      comment: "The tactical analysis of the KPL matches is elite. Never seen this level of detail in Kenya before.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCny_Ms_sJSBE5gnhfi4Ac155D303QW1w5YSBZboCB-WMAsdPNRzHE7hLzmCLek6PAZuGDVEfMzZWVMp-1JeJX30K0ZU0peDbtvy7c2DZB6_zUz6MKReQa4ujxgaYFTPmoUcPzNLb502vCqfz_Y9j5vPPE2OG1mAeM1AyK9LKa1reEOQC9Ly9r00ib4YS4TOJiLfSHA7Uo2JoPtiY1DM7Law0n0dRAQNe8yuyor0f3JFYZOFebfqCIvGKYbjDFM-FflNnogsXs04Uc2"
    },
    {
      name: "Kiplagat E.",
      role: "Football Blogger",
      comment: "Started with the monthly plan, moved to annual within 2 weeks. The ROI is incredible for my blog content.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ55DV48UoxOQ2zSzsDzxicj5htWy5juabL-hLZayUR5-o4eHZxojOPS3nzivoU9JeA-D4dLmyB93YcB7HjDvwDeU8OE1xm_eVuh3Nn9VVCtzjfECfABT311xRbrFwFA7m5v12SNDkvhWcDLh2sN1LWU00QcJYWSIIawvgQFD6uagpAsF1tjTOsBIVrMbhePdJiyYr_ZaqE5Q4Rj4x96tgQgPBZC7ggZlT1IW-K5jp65afWrxlh5pGAqahjcO_Rc2hUV3fg6cLmxu_"
    },
    {
      name: "Mwangi S.",
      role: "Professional Scout",
      comment: "Finally, a data platform that understands the local Kenyan game nuances. Highly recommended for agents.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQdx5HJPiJs48I4_SllOvzjz3t1nHTSXscqhDjpOI_RYFD65Oou8guov6ysJHgxIVhM5hT3H4946hkQpqVBkBv9dviuYOuTm78Nvaq_z134Di_yqYy2-Esuhoj_iQjZ-NtT_5fW7qbQMzbGGnsDGIVNHDH-9rrM-jfgtssQlix2fH16Bms_Wv4_pZaSwkfsVJIcS6_cH_lqbQBrXiHKlqtmBvHgyGpLXCZUWr07EhWHVDe2c_lcknp8OKnLVryHyH8qedb7t7Mf4a8"
    }
  ];

  return (
    <section className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-black font-serif text-center mb-16">Trusted by the Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/5 relative">
              <div className="text-yellow-400 flex mb-6">
                {"★★★★★".split("").map((s, idx) => <span key={idx}>{s}</span>)}
              </div>
              <p className="text-slate-300 italic mb-8 leading-relaxed">"{r.comment}"</p>
              <div className="flex items-center gap-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full border border-accent-blue/30" />
                <div>
                  <h4 className="font-bold text-white text-sm">{r.name}</h4>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{r.role}</p>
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
