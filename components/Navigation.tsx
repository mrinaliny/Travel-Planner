
import React from 'react';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
              <i className="fa-solid fa-plane-departure text-white text-xl"></i>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">SmartTravel<span className="text-indigo-600">Planner</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition-colors">Find Routes</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Cost Estimator</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Saved Trips</a>
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md">
              Sign In
            </button>
          </div>
          <button className="md:hidden text-slate-600">
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
