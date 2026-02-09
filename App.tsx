
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import AiDemo from './components/AiDemo';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Login from './components/Admin/Login';
import Dashboard from './components/Admin/Dashboard';

type View = 'public' | 'login' | 'admin';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('public');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const openForm = () => setIsFormOpen(true);
  const closeForm = () => setIsFormOpen(false);

  const handleLogin = (success: boolean) => {
    if (success) {
      setCurrentView('admin');
    }
  };

  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onBack={() => setCurrentView('public')} />;
  }

  if (currentView === 'admin') {
    return <Dashboard onLogout={() => setCurrentView('public')} />;
  }

  return (
    <div className="min-h-screen bg-pattern flex flex-col">
      {/* Navigation Updated with Login Handler */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass shadow-sm py-3`}>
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
            <button 
              onClick={() => setCurrentView('login')}
              className="text-sm font-semibold hover:text-emerald-600 px-3"
            >
              Staff Login
            </button>
            <button 
              onClick={openForm}
              className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-emerald-700 transition-all shadow-md"
            >
              Contact Us
            </button>
          </div>
        </div>
      </nav>
      
      <main className="flex-grow">
        <Hero onOpenForm={openForm} />
        
        <section id="how-it-works" className="py-24 px-4 bg-emerald-600 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-4">Simple & Practical Automation</h2>
              <p className="opacity-80">How ISLAMABAS transforms your institution in 4 easy steps.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Choose Goal", desc: "Select what to automate (Exams, Results, Portals)." },
                { step: "02", title: "Configure", desc: "We handle the technical setup—no skills needed." },
                { step: "03", title: "AI Execution", desc: "Let AI generate content and compute data." },
                { step: "04", title: "Scale", desc: "Monitor performance and focus on teaching." }
              ].map((item, idx) => (
                <div key={idx} className="relative group p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                  <span className="text-5xl font-black text-white/20 group-hover:text-emerald-400 transition-colors mb-4 block leading-none">{item.step}</span>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Features />
        <AiDemo />

        <section id="testimonials" className="py-24 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-slate-900">Educators Love Us</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-10 rounded-3xl bg-emerald-50 border border-emerald-100 italic relative">
                <span className="text-6xl text-emerald-200 absolute top-4 left-4 font-serif">“</span>
                <p className="text-lg text-emerald-900 relative z-10 mb-6">
                  ISLAMABAS EDTECH CONSULT transformed how we handle exams and results. What used to take weeks now takes hours.
                </p>
                <div className="flex items-center">
                  <img src="https://picsum.photos/seed/user1/40/40" className="w-12 h-12 rounded-full mr-4" alt="User" />
                  <div>
                    <h5 className="font-bold text-slate-900">School Administrator</h5>
                    <p className="text-xs text-slate-500">Kaduna State</p>
                  </div>
                </div>
              </div>
              <div className="p-10 rounded-3xl bg-blue-50 border border-blue-100 italic relative">
                <span className="text-6xl text-blue-200 absolute top-4 left-4 font-serif">“</span>
                <p className="text-lg text-blue-900 relative z-10 mb-6">
                  The AI lesson note generator alone saved me so much stress. I can finally focus on engaging my students properly.
                </p>
                <div className="flex items-center">
                  <img src="https://picsum.photos/seed/user2/40/40" className="w-12 h-12 rounded-full mr-4" alt="User" />
                  <div>
                    <h5 className="font-bold text-slate-900">JSS Teacher</h5>
                    <p className="text-xs text-slate-500">Secondary Education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Pricing onOpenForm={openForm} />

        <section id="faq" className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl font-black text-center mb-16">Common Questions</h2>
            <div className="space-y-6">
              {[
                { q: "Is this aligned with the Nigerian curriculum?", a: "Yes. All academic tools are designed around NERDC standards for Primary and Secondary schools." },
                { q: "Do teachers need technical skills?", a: "No. Everything is simple, guided, and beginner-friendly. We provide full training if needed." },
                { q: "Is our data secure?", a: "Absolutely. Security and privacy are our top priority. Your school's data belongs solely to you." },
                { q: "Can this work with low internet connectivity?", a: "Yes. The platform is optimized for Nigerian conditions, ensuring reliability even on slow connections." }
              ].map((faq, i) => (
                <details key={i} className="group p-6 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer">
                  <summary className="font-bold text-lg list-none flex justify-between items-center">
                    {faq.q}
                    <span className="text-emerald-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-slate-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-emerald-600 text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-5xl font-black mb-8 leading-tight">I Am Here for Students & Teachers First. Then, I Am Here for Nigeria.</h2>
            <p className="text-xl opacity-90 mb-12">Stop struggling with manual work. Start building smarter, faster, and better with AI.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={openForm}
                className="px-10 py-4 bg-white text-emerald-600 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
              >
                Start Free Trial
              </button>
              <button 
                onClick={openForm}
                className="px-10 py-4 border-2 border-white/30 hover:bg-white/10 rounded-2xl font-bold text-lg transition-all"
              >
                Book a Demo
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <BookingModal 
        isOpen={isFormOpen} 
        onClose={closeForm} 
      />
    </div>
  );
};

export default App;
