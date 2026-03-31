import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import { IndianRupee, FileText, AlertCircle, ArrowRight, Star } from 'lucide-react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Dashboard3DHero from '../components/Dashboard3DHero';
import AmbientStars from '../components/AmbientStars';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const { t } = useTranslation();
  const [stats, setStats] = useState({ eligibleCount: 0, totalBenefitApprox: 0 });

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/recommendations', config);
        setStats({ eligibleCount: data.length, totalBenefitApprox: data.length * 50000 }); // Mock approx logic
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      }
    };
    if (user) fetchRecommendations();
  }, [user]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#020617] font-sans text-slate-200 selection:bg-blue-500/30">
      
      <AmbientStars />
      
      {/* Deep spatial background mapping */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0f172a] to-slate-900/20 pointer-events-none" />
      
      <Sidebar />
      
      <div className="ml-64 flex-1 p-8 relative z-10 w-full max-w-[1600px] mx-auto">
        <header className="mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 drop-shadow-sm pb-1">
            {t('dashboard.welcome', { name: user.name })}
          </h1>
          <p className="text-slate-400 mt-2 font-medium">{t('dashboard.subtitle')}</p>
        </header>

        {/* Top Floating Glass Stat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          <div className="bg-slate-900/40 backdrop-blur-2xl rounded-[1.5rem] border border-white/5 p-6 shadow-xl hover:-translate-y-1 transition-transform duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-400 group-hover:text-blue-300 transition-colors uppercase tracking-wider">{t('dashboard.eligibleCount')}</h3>
              <div className="h-10 w-10 bg-blue-500/10 border border-blue-500/20 rounded-xl flex justify-center items-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <FileText className="h-5 w-5 text-blue-400" />
              </div>
            </div>
            <div className="text-4xl font-bold text-white tracking-tight">{stats.eligibleCount}</div>
            <p className="text-sm text-emerald-400 font-medium mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {t('dashboard.newThisBudget')}
            </p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-2xl rounded-[1.5rem] border border-white/5 p-6 shadow-xl hover:-translate-y-1 transition-transform duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-400 group-hover:text-indigo-300 transition-colors uppercase tracking-wider">{t('dashboard.totalBenefit')}</h3>
              <div className="h-10 w-10 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex justify-center items-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <IndianRupee className="h-5 w-5 text-indigo-400" />
              </div>
            </div>
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
              ₹{stats.totalBenefitApprox.toLocaleString()}
            </div>
            <p className="text-sm text-slate-400 mt-2 font-medium">{t('dashboard.maxPossible')}</p>
          </div>

          <div className="bg-slate-900/40 backdrop-blur-2xl rounded-[1.5rem] border border-white/5 p-6 shadow-xl hover:-translate-y-1 transition-transform duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-slate-400 group-hover:text-amber-300 transition-colors uppercase tracking-wider">{t('dashboard.actionReq')}</h3>
              <div className="h-10 w-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex justify-center items-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <AlertCircle className="h-5 w-5 text-amber-400" />
              </div>
            </div>
            <div className="text-4xl font-bold text-white tracking-tight">1</div>
            <p className="text-sm text-amber-500 font-medium mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              {t('dashboard.updateKyC')}
            </p>
          </div>
          
        </div>

        {/* Lower Grid: Recommendations & Huge 3D AI Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[24rem]">
          
          {/* Glassy Recommendation Callout */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl shadow-xl overflow-hidden flex flex-col h-full border-t-white/10">
            <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-white/5">
              <h3 className="font-semibold tracking-wide text-slate-200">{t('dashboard.topSchemes')}</h3>
              <Link to="/recommendations" className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 group">
                {t('dashboard.viewAll')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="p-8 flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-[1.5rem] bg-blue-600/10 border border-blue-500/20 flex items-center justify-center mb-6 shadow-inner">
                 <Star className="w-10 h-10 text-blue-400" />
              </div>
              <p className="text-slate-400 text-sm mb-8 max-w-[220px]">{t('dashboard.checkRecs')}</p>
              <Link to="/recommendations" className="bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 font-semibold px-8 py-3 rounded-xl transition-all shadow-lg hover:-translate-y-0.5">
                {t('dashboard.goRecs')}
              </Link>
            </div>
          </div>

          {/* Epic AI Insights Panel featuring Dashboard3DHero Engine */}
          <div className="relative bg-gradient-to-br from-[#0a0f1e] to-[#020617] border border-white/10 border-t-indigo-500/20 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.5)] p-10 flex flex-col justify-center overflow-hidden h-full group">
            
            {/* The 3D Magic rendering deep behind the text */}
            <Dashboard3DHero />
            
            {/* Overlay Gradient to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 to-transparent pointer-events-none z-10" />

            {/* Content layered above the 3D canvas and gradients */}
            <div className="relative z-20 w-full md:w-3/4 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold mb-5 shadow-inner">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                AI Processing Active
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white drop-shadow-md tracking-tight leading-tight">
                {t('dashboard.aiInsightsTitle')}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-8 drop-shadow-lg max-w-sm">
                {t('dashboard.aiInsightsDesc')}
              </p>
              
              <Link to="/budget" className="inline-block pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg group-hover:border-white/40">
                {t('dashboard.readAi')}
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
