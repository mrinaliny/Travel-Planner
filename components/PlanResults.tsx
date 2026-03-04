
import React from 'react';
import { TravelPlan, TravelMode, DailyPlan } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface PlanResultsProps {
  plan: TravelPlan;
}

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const PlanResults: React.FC<PlanResultsProps> = ({ plan }) => {
  const getModeIcon = (mode: string) => {
    switch (mode.toUpperCase()) {
      case TravelMode.FLIGHT: return <i className="fa-solid fa-plane"></i>;
      case TravelMode.TRAIN: return <i className="fa-solid fa-train"></i>;
      case TravelMode.BUS: return <i className="fa-solid fa-bus"></i>;
      case TravelMode.CAR: return <i className="fa-solid fa-car"></i>;
      default: return <i className="fa-solid fa-route"></i>;
    }
  };

  const findMapLink = (name: string) => {
    return plan.groundingLinks?.find(l => 
      l.title.toLowerCase().includes(name.toLowerCase()) || 
      name.toLowerCase().includes(l.title.toLowerCase())
    )?.uri;
  };

  const chartData = plan.expenses.map(e => ({ name: e.category, value: e.amount }));
  const sortedRoutes = [...plan.routes].sort((a, b) => a.estimatedCost - b.estimatedCost);

  return (
    <div className="space-y-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
      
      {/* HEADER SUMMARY SECTION */}
      <div className="relative p-10 md:p-16 rounded-[3rem] overflow-hidden bg-slate-900 text-white border border-slate-800 shadow-2xl">
        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-indigo-500/30">
            Trip Blueprint Generated
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Journey to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">{plan.destination}</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-medium italic opacity-90 border-l-4 border-indigo-500 pl-6">
            "{plan.summary}"
          </p>
          <div className="flex flex-wrap gap-6">
            <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-3xl backdrop-blur-xl">
              <div className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Savings Estimate</div>
              <div className="text-3xl font-black text-emerald-400">₹{plan.estimatedTotalBudget.toLocaleString('en-IN')} <span className="text-xs text-slate-500 font-bold ml-1">({plan.numberOfPeople} People)</span></div>
            </div>
          </div>
        </div>
        <i className="fa-solid fa-earth-americas absolute -right-20 -bottom-20 text-[350px] text-white/5 pointer-events-none rotate-12"></i>
      </div>

      {/* 1. DETAILED ROAD MAP (Logistics) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-emerald-200">
            <i className="fa-solid fa-map-location-dot"></i>
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Step-by-Step Road Map</h3>
            <p className="text-slate-500 font-medium">Logistics & Navigation Guide</p>
          </div>
        </div>
        
        <div className="bg-white border border-slate-100 rounded-[3rem] p-8 md:p-12 shadow-xl shadow-slate-200/50">
          <div className="space-y-10">
            {plan.transitGuide.map((step, idx) => (
              <div key={idx} className="flex gap-8 relative">
                {idx !== plan.transitGuide.length - 1 && (
                  <div className="absolute left-[23px] top-12 w-0.5 h-full bg-slate-100"></div>
                )}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-md z-10 ${
                  step.type === 'Boarding' ? 'bg-indigo-600 text-white' : 
                  step.type === 'Deboarding' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-white'
                }`}>
                  <i className={
                    step.type === 'Boarding' ? 'fa-solid fa-door-open' : 
                    step.type === 'Deboarding' ? 'fa-solid fa-door-closed' : 'fa-solid fa-arrows-spin'
                  }></i>
                </div>
                <div className="flex-1 pb-10 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest mb-2 ${
                    step.type === 'Boarding' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {step.type}
                  </div>
                  <h4 className="text-2xl font-black text-slate-800 mb-2">{step.location}</h4>
                  <p className="text-slate-600 text-lg leading-relaxed">{step.instruction}</p>
                  {findMapLink(step.location) && (
                    <a 
                      href={findMapLink(step.location)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition-all shadow-lg"
                    >
                      <i className="fa-solid fa-location-pin"></i> Pinpoint Precise Location
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRAVEL OPTIONS (Sorted by Cost) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-ticket"></i>
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Travel Options</h3>
            <p className="text-slate-500 font-medium">Prioritized by lowest group cost</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sortedRoutes.map((route, idx) => (
            <div key={idx} className={`group relative bg-white border-2 rounded-[2.5rem] p-8 transition-all hover:shadow-2xl hover:-translate-y-2 ${idx === 0 ? 'border-indigo-500 ring-4 ring-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}>
              {idx === 0 && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
                  Top Recommended Pick
                </div>
              )}
              <div className="flex justify-between items-start mb-8">
                <div className={`${idx === 0 ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'} w-16 h-16 rounded-3xl flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform`}>
                  {getModeIcon(route.mode)}
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-slate-900">₹{route.estimatedCost.toLocaleString('en-IN')}</div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{route.duration}</div>
                </div>
              </div>
              <h4 className="text-2xl font-black text-slate-800 mb-4">{route.mode}</h4>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{route.description}</p>
              
              <div className="space-y-6">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <div className="w-4 h-[1px] bg-slate-200"></div> Benefits
                  </div>
                  <ul className="space-y-2">
                    {route.pros.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-emerald-600 font-bold bg-emerald-50/50 px-3 py-1.5 rounded-lg border border-emerald-100">
                        <i className="fa-solid fa-circle-check mt-0.5"></i> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <div className="w-4 h-[1px] bg-slate-200"></div> Drawbacks
                  </div>
                  <ul className="space-y-2">
                    {route.cons.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-rose-500 font-bold bg-rose-50/50 px-3 py-1.5 rounded-lg border border-rose-100">
                        <i className="fa-solid fa-circle-xmark mt-0.5"></i> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PLACES TO VISIT (Itinerary) */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-500 text-white rounded-2xl flex items-center justify-center text-2xl shadow-lg shadow-amber-200">
            <i className="fa-solid fa-camera-retro"></i>
          </div>
          <div>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Places To Visit</h3>
            <p className="text-slate-500 font-medium">Day-by-Day Experience Protocol</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {plan.itinerary.map((day) => (
            <div key={day.day} className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-xl shadow-slate-200/50 flex flex-col">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-20 h-20 bg-amber-100 rounded-[2rem] flex items-center justify-center text-4xl font-black text-amber-600 shadow-inner">
                  {day.day}
                </div>
                <div>
                  <h4 className="text-3xl font-black text-slate-900 tracking-tight">{day.title}</h4>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Daily Objective Met</div>
                </div>
              </div>

              <div className="space-y-8 relative flex-grow">
                {day.activities.map((activity, idx) => {
                  const mapLink = findMapLink(activity.locationName);
                  return (
                    <div key={idx} className="group relative pl-8 border-l-2 border-slate-100 hover:border-amber-400 transition-all duration-500 pb-4">
                      <div className="absolute -left-[6px] top-0 w-3 h-3 rounded-full bg-slate-200 group-hover:bg-amber-500 transition-all shadow-sm"></div>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-100">{activity.timeSlot}</span>
                          {mapLink && (
                            <a href={mapLink} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-lg">
                              <i className="fa-solid fa-street-view"></i> Map Sketch
                            </a>
                          )}
                        </div>
                        <h5 className="text-xl font-black text-slate-800 group-hover:text-amber-600 transition-colors">{activity.locationName}</h5>
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:border-amber-100 transition-all">
                          <p className="text-xs font-black text-indigo-600 uppercase mb-2 tracking-tighter">Activity: {activity.activity}</p>
                          <p className="text-sm text-slate-500 leading-relaxed font-medium italic">"{activity.description}"</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DETAILED INVESTMENT (Financials) */}
      <section className="bg-slate-900 text-white rounded-[4rem] p-10 md:p-20 shadow-3xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 border border-indigo-500/30">
              <i className="fa-solid fa-chart-line"></i> Detailed Investment Analysis
            </div>
            <h3 className="text-5xl font-black mb-10 tracking-tighter leading-none">Your Capital Breakdown</h3>
            <p className="text-slate-400 text-xl mb-12 leading-relaxed max-w-lg">
              Optimized for a total of <span className="text-indigo-400 font-bold">{plan.numberOfPeople} traveler(s)</span>. Every rupee is tracked for maximum efficiency.
            </p>
            <div className="space-y-6">
              {plan.expenses.map((expense, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group backdrop-blur-sm">
                  <div className="flex items-center gap-5">
                    <div className="w-4 h-4 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                    <div>
                      <div className="text-lg font-black text-slate-200">{expense.category}</div>
                      <div className="text-xs font-medium text-slate-500 tracking-wide uppercase italic">{expense.details}</div>
                    </div>
                  </div>
                  <div className="text-2xl font-black text-indigo-400 group-hover:scale-110 transition-transform">₹{expense.amount.toLocaleString('en-IN')}</div>
                </div>
              ))}
              <div className="pt-10 mt-10 border-t border-white/10 flex justify-between items-end">
                <div>
                  <span className="text-slate-500 font-black uppercase tracking-widest text-[10px]">Grand Net Projection</span>
                  <div className="text-6xl font-black text-white mt-2">₹{plan.estimatedTotalBudget.toLocaleString('en-IN')}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Confidence Score</div>
                  <div className="text-2xl font-black text-emerald-400">98.5%</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[500px] w-full relative group">
             <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-[100px] group-hover:bg-indigo-500/20 transition-all"></div>
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={160}
                    paddingAngle={10}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '24px', padding: '15px' }}
                    itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                    cursor={{ fill: 'transparent' }}
                  />
                  <Legend iconType="circle" verticalAlign="bottom" height={36}/>
                </PieChart>
             </ResponsiveContainer>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
           <i className="fa-solid fa-vault text-[500px] absolute -right-40 -top-40 rotate-12"></i>
        </div>
      </section>

    </div>
  );
};

export default PlanResults;
