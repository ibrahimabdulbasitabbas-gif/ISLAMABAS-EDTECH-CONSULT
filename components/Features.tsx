
import React from 'react';

const features = [
  {
    title: "AI Lesson Note Generator",
    description: "Generate daily or weekly lesson notes instantly across subjects — aligned with the Nigerian curriculum.",
    benefit: "Teachers save hours every week.",
    icon: "🧠",
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Exam Questions & Answers Setup",
    description: "NERDC-aligned objective and theory question banks with accurate answer keys.",
    benefit: "Faster exam preparation with zero stress.",
    icon: "📝",
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Automated Result Computation",
    description: "Automatic grading, score sheets, analytics, and professional print-ready result formats.",
    benefit: "Error-free results in minutes, not days.",
    icon: "📊",
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "CBT Test Platform",
    description: "Full JAMB/WAEC style computer-based testing system with analytics and performance tracking.",
    benefit: "Modern exams, real insights, better outcomes.",
    icon: "💻",
    color: "bg-purple-50 text-purple-600"
  },
  {
    title: "School Management Website",
    description: "Custom portals for admins, teachers, parents, and students — results, fees, calendars.",
    benefit: "One system. Total control.",
    icon: "🌐",
    color: "bg-rose-50 text-rose-600"
  },
  {
    title: "WhatsApp AI (KIRA)",
    description: "Banking-grade intelligence via WhatsApp for instant responses and smart workflows.",
    benefit: "Instant engagement 24/7.",
    icon: "💬",
    color: "bg-green-50 text-green-600"
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-slate-900 mb-4">What We Help You Do</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Comprehensive tools designed to eliminate administrative burden and let you focus on what truly matters: education.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-8 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-300">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-inner ${f.color}`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">{f.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{f.description}</p>
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Top Benefit</p>
                <p className="text-emerald-600 font-bold">{f.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
