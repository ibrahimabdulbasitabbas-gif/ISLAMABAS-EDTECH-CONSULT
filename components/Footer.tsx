
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xl">I</span>
              </div>
              <span className="font-bold text-xl">ISLAMABAS <span className="text-emerald-500">EDTECH</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              From Exams to AI Mastery — 90% Efficiency Guaranteed. We are building the future of Nigerian education through smart automation.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                <span className="text-lg">📱</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                <span className="text-lg">📷</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                <span className="text-lg">𝕏</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-emerald-500 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-emerald-500 uppercase tracking-widest text-xs">Contact Us</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-start">
                <span className="mr-3 text-emerald-500">📍</span>
                Rigachikun, Igabi LGA, Kaduna State
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-emerald-500">📞</span>
                08068984423
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-emerald-500">✉️</span>
                hello@islamabasedtech.com
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2024 ISLAMABAS EDTECH CONSULT. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
