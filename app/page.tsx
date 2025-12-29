'use client';
import { useState } from 'react';
import { Shield, AlertTriangle, Loader2, Gavel, Scale } from 'lucide-react';import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const analyze = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        console.error('API Error:', errorData);
        alert(`Error: ${errorData.error || 'Failed to analyze text'}`);
        return;
      }
      
      const data = await res.json();
      console.log('Analysis Result:', data);
      setResult(data);
    } catch (error) {
      console.error('Error during analysis:', error);
      alert('An error occurred while analyzing the text. Please check the console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617]">
      <nav className="p-6 border-b border-slate-800 flex items-center gap-2">
        <Scale className="text-blue-500" />
        <span className="text-xl font-bold tracking-tighter">LEXGUARD AI</span>
      </nav>

      <main className="max-w-4xl mx-auto py-12 px-6">        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-4 backdrop-blur-xl">
          <textarea
            className="w-full h-64 bg-transparent border-none focus:ring-0 p-4 text-lg text-slate-300 resize-none"
            placeholder="Paste contract text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <div className="flex justify-end p-4 border-t border-slate-800">
            <button onClick={analyze} disabled={loading || !text} className="bg-blue-600 hover:bg-blue-500 px-10 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all">
              {loading ? <Loader2 className="animate-spin" /> : <Gavel size={18} />}
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-12 space-y-6">              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl text-center">
                  <div className={`text-6xl font-black ${result.score > 70 ? 'text-emerald-500' : 'text-rose-500'}`}>{result.score}%</div>
                  <div className="text-slate-500 text-xs font-bold uppercase mt-2">Safety Score</div>
                </div>
                <div className="md:col-span-2 bg-slate-900 border border-slate-800 p-8 rounded-3xl">
                  <p className="text-white text-lg leading-relaxed">{result.summary}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2"><AlertTriangle className="text-amber-500" /> Risks Detected</h3>
                {result.risks?.map((risk: any, i: number) => (
                  <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                    <span className="text-xs font-bold text-rose-400 uppercase">{risk.severity} Severity</span>
                    <h4 className="text-white font-bold text-lg mt-1">{risk.message}</h4>
                    <p className="text-sm text-slate-500 italic mt-3 bg-black/30 p-4 rounded-xl border border-slate-800">"{risk.clause}"</p>
                  </div>
                ))}
              </div>
            </motion.div>          )}
        </AnimatePresence>
      </main>
    </div>
  );
}