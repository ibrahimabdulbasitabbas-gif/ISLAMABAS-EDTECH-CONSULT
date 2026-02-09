
import React from 'react';

interface PricingProps {
  onOpenForm: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onOpenForm }) => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for exploring our AI capabilities.",
      features: ["Basic Lesson Notes", "Limited AI Usage", "NERDC Aligned Content", "Community Support"],
      cta: "Start Free Trial",
      highlight: false
    },
    {
      name: "School Basic",
      price: "₦25,000",
      description: "For small to mid-sized schools.",
      features: ["Advanced Lesson Notes", "Full Exam Setup Tool", "Result Computation", "Email Support", "1 Admin Account"],
      cta: "Get Started",
      highlight: true
    },
    {
      name: "School Pro",
      price: "₦75,000",
      description: "Complete digital transformation for institutions.",
      features: ["Full CBT Platform", "Custom School Website", "Teacher AI Training", "Analytics Dashboard", "Priority Support"],
      cta: "Go Pro",
      highlight: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Simple & Transparent Pricing</h2>
          <p className="text-slate-600">Choose the plan that fits your institution's growth stage.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <div key={i} className={`relative p-8 rounded-3xl transition-all duration-300 ${p.highlight ? 'bg-white shadow-2xl scale-105 border-2 border-emerald-500 z-10' : 'bg-white/50 border border-slate-200'}`}>
              {p.highlight && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Most Popular</span>}
              <h3 className="text-2xl font-black mb-2">{p.name}</h3>
              <p className="text-slate-500 text-sm mb-6">{p.description}</p>
              <div className="mb-8">
                <span className="text-4xl font-black">{p.price}</span>
                {p.price !== 'Free' && <span className="text-slate-400 font-medium text-sm"> /term</span>}
              </div>
              <ul className="space-y-4 mb-8">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center text-sm text-slate-700">
                    <svg className="w-5 h-5 text-emerald-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={onOpenForm}
                className={`w-full py-4 rounded-xl font-bold transition-all ${p.highlight ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-100 text-slate-900 hover:bg-slate-200'}`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
