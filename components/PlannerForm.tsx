
import React, { useState } from 'react';
import { PlannerInput, TravelMode } from '../types';

interface PlannerFormProps {
  onSubmit: (data: PlannerInput) => void;
  isLoading: boolean;
}

const PlannerForm: React.FC<PlannerFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<PlannerInput>({
    origin: '',
    destination: '',
    durationDays: 3,
    numberOfPeople: 1,
    preferredMode: TravelMode.ANY,
    preferences: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleGeolocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setFormData(prev => ({ ...prev, origin: 'Current Location' }));
      });
    }
  };

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl shadow-indigo-100/50 p-6 md:p-10 border border-slate-100 backdrop-blur-sm bg-white/90">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">AI Trip Architect</h2>
          <p className="text-sm text-slate-500 font-medium italic">Crafting the perfect budget-friendly route</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Origin */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">From Where?</label>
            <div className="relative group">
              <input
                type="text"
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium"
                placeholder="Starting City"
                value={formData.origin}
                onChange={e => setFormData({ ...formData, origin: e.target.value })}
              />
              <i className="fa-solid fa-location-dot absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"></i>
              <button 
                type="button"
                onClick={handleGeolocation}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-indigo-600 transition-colors"
                title="Use current location"
              >
                <i className="fa-solid fa-location-crosshairs"></i>
              </button>
            </div>
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">To Where?</label>
            <div className="relative group">
              <input
                type="text"
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium"
                placeholder="Destination"
                value={formData.destination}
                onChange={e => setFormData({ ...formData, destination: e.target.value })}
              />
              <i className="fa-solid fa-plane-arrival absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors"></i>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Duration */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Days</label>
            <div className="relative group">
              <input
                type="number"
                min="1"
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium"
                value={formData.durationDays}
                onChange={e => setFormData({ ...formData, durationDays: parseInt(e.target.value) || 1 })}
              />
              <i className="fa-solid fa-calendar absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors"></i>
            </div>
          </div>

          {/* People Count */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Travelers</label>
            <div className="relative group">
              <input
                type="number"
                min="1"
                required
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium"
                value={formData.numberOfPeople}
                onChange={e => setFormData({ ...formData, numberOfPeople: parseInt(e.target.value) || 1 })}
              />
              <i className="fa-solid fa-user-group absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors"></i>
            </div>
          </div>

          {/* Preferred Mode */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Best Travel Via</label>
            <div className="relative group">
              <select
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium appearance-none"
                value={formData.preferredMode}
                onChange={e => setFormData({ ...formData, preferredMode: e.target.value as TravelMode })}
              >
                <option value={TravelMode.ANY}>Surprise Me (Any)</option>
                <option value={TravelMode.FLIGHT}>Flight</option>
                <option value={TravelMode.TRAIN}>Train</option>
                <option value={TravelMode.BUS}>Bus</option>
                <option value={TravelMode.CAR}>Car</option>
              </select>
              <i className="fa-solid fa-route absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"></i>
              <i className="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none"></i>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Other Details (e.g. Budget Hotels, Foodie, Vegan)</label>
          <textarea
            className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-medium"
            placeholder="Tell us more to customize your plan..."
            rows={2}
            value={formData.preferences}
            onChange={e => setFormData({ ...formData, preferences: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-5 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 transition-all ${
            isLoading ? 'opacity-70 cursor-not-allowed translate-y-1' : 'hover:shadow-indigo-200 hover:-translate-y-1 active:scale-[0.98]'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Calculating Lowest Costs...
            </>
          ) : (
            <>
              GENERATE MY PLAN
              <i className="fa-solid fa-arrow-right"></i>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PlannerForm;
