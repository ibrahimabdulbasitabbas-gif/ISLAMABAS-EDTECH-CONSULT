
import React from 'react';

interface HeroProps {
  onOpenForm: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenForm }) => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-1/2 bg-emerald-50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-8 animate-bounce">
          ✨ 90% Efficiency Guaranteed for Nigerian Educators
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight">
          Join the AI Automation <br/> 
          <span className="text-emerald-600">Revolution</span> In Education
        </h1>
        
        <p className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop burning precious time on tasks AI can handle. We streamline your school operations, 
          empower teachers, and save costs. Built for the modern Nigerian institution.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onOpenForm}
            className="w-full sm:w-auto px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200"
          >
            Start Free Trial
          </button>
          <button 
            onClick={onOpenForm}
            className="w-full sm:w-auto px-10 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
          >
            Talk to an Expert
          </button>
        </div>

        <div className="mt-20">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Trusted by Educators & Institutions Across Nigeria</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale contrast-125">
            <img src="https://picsum.photos/seed/edu1/120/40" alt="Logo" className="h-8" />
            <img src="https://picsum.photos/seed/edu2/120/40" alt="Logo" className="h-8" />
            <img src="https://picsum.photos/seed/edu3/120/40" alt="Logo" className="h-8" />
            <img src="https://picsum.photos/seed/edu4/120/40" alt="Logo" className="h-8" />
            <img src="https://picsum.photos/seed/edu5/120/40" alt="Logo" className="h-8" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
