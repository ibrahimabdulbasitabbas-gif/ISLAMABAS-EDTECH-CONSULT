
import React, { useState } from 'react';
import { generateLessonNote } from '../services/geminiService';

const AiDemo: React.FC = () => {
  const [subject, setSubject] = useState('Mathematics');
  const [grade, setGrade] = useState('JSS 3');
  const [topic, setTopic] = useState('Quadratic Equations');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const note = await generateLessonNote(subject, grade, topic);
      setResult(note || 'No output generated.');
    } catch (err) {
      setResult('Failed to generate lesson note. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-600/10 blur-[120px] rounded-full"></div>
      
      <div className="max-w-5xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-bold tracking-widest text-xs uppercase mb-4 inline-block">Interactive Preview</span>
          <h2 className="text-4xl font-black mb-6">Experience the AI Magic</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Try our NERDC-aligned Lesson Note Generator. Select your criteria and watch the AI work its magic.
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-8 backdrop-blur-xl">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Subject</label>
              <input 
                type="text" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Grade / Level</label>
              <input 
                type="text" 
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Topic</label>
              <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold rounded-2xl transition-all shadow-xl shadow-emerald-900/20"
          >
            {loading ? 'Generating Lesson Note...' : 'Generate Lesson Note Now'}
          </button>

          {result && (
            <div className="mt-10 p-6 bg-slate-900 rounded-2xl border border-slate-700 h-96 overflow-y-auto text-slate-300 font-mono text-sm whitespace-pre-wrap">
              {result}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiDemo;
