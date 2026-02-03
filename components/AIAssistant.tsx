
import React, { useState } from 'react';
import { getTacticalInsight } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const result = await getTacticalInsight(query);
    setResponse(result || 'No insight found.');
    setLoading(false);
  };

  const suggestions = [
    "Predict Gor Mahia's next match tactics",
    "Analyze Tusker FC defensive stability",
    "Identify top goalscoring trends in KPL",
    "Simulate a 4-3-3 vs 3-5-2 in local conditions"
  ];

  return (
    <section id="ai-assistant" className="py-24 bg-primary-dark border-y border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue font-bold text-xs uppercase tracking-widest mb-4">
            Gemini Powered
          </div>
          <h2 className="text-4xl font-black font-serif mb-4">Tactical AI Assistant</h2>
          <p className="text-slate-400">Ask our AI for specific tactical breakdowns or predictions based on current DCA datasets.</p>
        </div>

        <div className="bg-[#1a1f2e] p-8 rounded-3xl border border-white/10 shadow-inner">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex: How will Gor Mahia's high press affect AFC Leopards' build-up?"
                className="w-full bg-[#0a0c10] border border-white/10 rounded-2xl p-5 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-accent-blue resize-none min-h-[120px]"
              />
              <button
                onClick={handleAsk}
                disabled={loading}
                className="absolute bottom-4 right-4 bg-accent-blue hover:bg-blue-600 disabled:bg-slate-700 text-white font-bold px-6 py-2 rounded-xl transition-all shadow-lg"
              >
                {loading ? 'Analyzing...' : 'Get Insight'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {suggestions.map((s, i) => (
                <button 
                  key={i} 
                  onClick={() => setQuery(s)}
                  className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 text-slate-500 hover:text-accent-blue hover:bg-white/10 transition-all border border-white/5"
                >
                  {s}
                </button>
              ))}
            </div>

            {response && (
              <div className="mt-6 p-6 rounded-2xl bg-accent-blue/5 border border-accent-blue/10 animate-fade-in">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-accent-blue">✨</span>
                  <span className="text-xs font-black uppercase text-accent-blue tracking-tighter">AI Tactical Report</span>
                </div>
                <p className="text-slate-300 leading-relaxed italic">
                  "{response}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
