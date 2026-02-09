
import React, { useState, useEffect } from 'react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-200">
            <span className="text-white font-black text-xl">I</span>
          </div>
          <span className="font-bold text-lg tracking-tight hidden sm:block">ISLAMABAS <span className="text-emerald-600">EDTECH</span></span>
        </div>
        
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
          <a href="#demo" className="hover:text-emerald-600 transition-colors">AI Demo</a>
          <a href="#pricing" className="hover:text-emerald-600 transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-emerald-600 transition-colors">FAQ</a>
        </div>

        <div className="flex items-center space-x-4">
          <button className="text-sm font-semibold hover:text-emerald-600">Login</button>
          <button className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-md">
            Start Free Trial
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
