
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import PlannerForm from './components/PlannerForm';
import PlanResults from './components/PlanResults';
import { PlannerInput, TravelPlan } from './types';
import { generateTravelPlan } from './services/geminiService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePlanSubmit = async (data: PlannerInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateTravelPlan(data);
      setPlan(generatedPlan);
      // Smooth scroll to results
      setTimeout(() => {
        window.scrollTo({ top: document.getElementById('results-view')?.offsetTop || 800, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError("Strategic Error: We couldn't fetch real-time data for this route. Please re-adjust parameters.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfdfd] selection:bg-indigo-100 selection:text-indigo-900">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-white pb-24 pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-2xl mb-6">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
                <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">Next-Gen AI Travel Engine v3.0</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter mb-6 leading-[0.9]">
                Travel Smarter.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800">Save Better.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
                The absolute lowest prices, most efficient routes, and hyper-personalized itineraries—all analyzed in seconds by Gemini Pro.
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <PlannerForm onSubmit={handlePlanSubmit} isLoading={isLoading} />
            </div>
          </div>
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-0">
             <div className="absolute top-[-15%] right-[-15%] w-[800px] h-[800px] bg-indigo-50/50 rounded-full blur-[120px]"></div>
             <div className="absolute bottom-[-15%] left-[-15%] w-[800px] h-[800px] bg-violet-50/50 rounded-full blur-[120px]"></div>
          </div>
        </div>

        {/* Results Area */}
        <div id="results-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-50">
          {error && (
            <div className="bg-rose-50 border-2 border-rose-100 text-rose-700 px-8 py-5 rounded-[2rem] flex items-center gap-4 mb-12 shadow-xl shadow-rose-100/50 animate-bounce">
              <i className="fa-solid fa-triangle-exclamation text-2xl"></i>
              <span className="font-bold">{error}</span>
            </div>
          )}

          {plan ? (
            <PlanResults plan={plan} />
          ) : !isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-3">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 text-2xl group-hover:rotate-12 transition-transform">
                  <i className="fa-solid fa-microchip"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Cost Optimization</h3>
                <p className="text-slate-500 font-medium leading-relaxed">Our AI scans thousands of data points to secure the absolute lowest budget per traveler.</p>
              </div>
              <div className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-3">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 text-2xl group-hover:rotate-12 transition-transform">
                  <i className="fa-solid fa-map"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Precision Mapping</h3>
                <p className="text-slate-500 font-medium leading-relaxed">Exact coordinates for boarding, deboarding, and sightseeing using Google Grounding.</p>
              </div>
              <div className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all hover:-translate-y-3">
                <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-8 text-2xl group-hover:rotate-12 transition-transform">
                  <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Hackathon Ready</h3>
                <p className="text-slate-500 font-medium leading-relaxed">Enterprise-grade architecture paired with award-winning UX design principles.</p>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-slate-950 text-slate-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center border-b border-slate-800 pb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-indigo-600 p-2 rounded-xl">
                  <i className="fa-solid fa-plane-departure text-white text-lg"></i>
                </div>
                <span className="text-2xl font-black text-white tracking-tighter">SmartTravel<span className="text-indigo-500">Planner</span></span>
              </div>
              <p className="text-sm font-medium italic">"Winning the world, one route at a time."</p>
            </div>
            <div className="flex justify-center gap-12 text-sm font-black uppercase tracking-widest">
              <a href="#" className="hover:text-indigo-400 transition-colors">Vision</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">Logic</a>
              <a href="#" className="hover:text-indigo-400 transition-colors">Stack</a>
            </div>
            <div className="flex justify-end gap-6 text-2xl">
              <i className="fa-brands fa-x-twitter hover:text-white cursor-pointer transition-all"></i>
              <i className="fa-brands fa-linkedin hover:text-white cursor-pointer transition-all"></i>
              <i className="fa-brands fa-github-alt hover:text-white cursor-pointer transition-all"></i>
            </div>
          </div>
          <div className="mt-10 text-center text-[10px] font-black uppercase tracking-[0.5em] opacity-30">
            © 2025 Smart Travel Planner • AI-First Architecture • Produced for Hackathon Excellence
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
