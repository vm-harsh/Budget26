import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, BarChart3, Receipt, HelpCircle } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors duration-200">
      <header className="px-8 py-6 flex justify-between items-center top-0 z-50">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-blue-600 dark:text-blue-500" />
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Budget Analyzer</span>
        </div>
        <nav className="flex gap-4">
          <Link to="/login" className="px-5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">Log in</Link>
          <Link to="/signup" className="px-5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Get Started</Link>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center -mt-10 px-4">
        <div className="text-center max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight">
            Decode the Budget. <br className="hidden md:block"/> Maximize your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Benefits.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto">
            Discover active government schemes tailored to your profile and understand how the latest India budget impacts your finances using AI.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-slate-900 dark:bg-blue-600 rounded-full hover:bg-slate-800 dark:hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              Start Your Analysis <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl w-full">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
            <div className="h-14 w-14 bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center rounded-xl mb-6">
              <Receipt className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3 dark:text-white">AI Budget Decoder</h3>
            <p className="text-slate-500 dark:text-slate-400">Simplify complex budget documents into personalized financial insights based on your income and occupation.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
            <div className="h-14 w-14 bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center rounded-xl mb-6">
              <BarChart3 className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3 dark:text-white">Eligibility Engine</h3>
            <p className="text-slate-500 dark:text-slate-400">Instantly match with state and central government schemes you qualify for without reading endless guides.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
            <div className="h-14 w-14 bg-violet-50 dark:bg-violet-900/30 flex items-center justify-center rounded-xl mb-6">
              <HelpCircle className="h-7 w-7 text-violet-600 dark:text-violet-400" />
            </div>
            <h3 className="text-xl font-semibold mb-3 dark:text-white">Missed Opportunities</h3>
            <p className="text-slate-500 dark:text-slate-400">Find exactly how much money or collateral-free loans you're missing out on by not claiming your benefits.</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Landing;
