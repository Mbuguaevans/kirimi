
import React, { useState } from 'react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Where do you get your football data?", a: "We aggregate data from Opta, SportRadar, and our proprietary local tracking systems present at major KPL match days." },
    { q: "How accurate are the match predictions?", a: "Historical testing shows an 85% success rate for outcome probabilities (Win/Draw/Loss) when betting value is identified." },
    { q: "Can I pay using M-Pesa Express?", a: "Yes! Simply enter your number at checkout and you'll receive a push prompt to enter your PIN directly on your phone." },
    { q: "Do you cover European leagues as well?", a: "Absolutely. Pro and Premium plans include the top 5 European leagues plus the UEFA Champions League." },
    { q: "Is there a free trial available?", a: "We offer a 'Free Tier' that includes basic league tables and limited predictions for the weekend's featured KPL match." }
  ];

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-black font-serif text-center mb-12">Common Questions</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full text-left p-6 flex justify-between items-center hover:bg-white/5 transition-all"
            >
              <span className="font-bold text-slate-200">{faq.q}</span>
              <span className={`text-accent-blue transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
            <div className={`transition-all duration-300 overflow-hidden ${openIndex === i ? 'max-h-40' : 'max-h-0'}`}>
              <p className="p-6 pt-0 text-slate-400 text-sm leading-relaxed border-t border-white/5">
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
