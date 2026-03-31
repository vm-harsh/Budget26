import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { AuthContext } from '../context/AuthContext';
import { Bot, RefreshCcw, Sparkles } from 'lucide-react';
import AmbientStars from '../components/AmbientStars';

const BudgetInsights = () => {
  const { user } = useContext(AuthContext);
  const { t, i18n } = useTranslation();
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get(`http://localhost:5000/api/recommendations/budget-impact?lang=${i18n.language}`, config);
        setInsight(data);
      } catch (error) {
        setError("AI Engine temporarily unavailable via invalid OpenAI API Key or network issue. The raw scheme data is displayed.");
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchInsights();
  }, [user]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#020617] font-sans text-slate-200 selection:bg-indigo-500/30">
      
      <AmbientStars />

      {/* Deep spatial background */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#0f172a] to-slate-900/20 pointer-events-none" />
      
      <Sidebar />
      <div className="ml-64 flex-1 p-8 max-w-[1400px] mx-auto relative z-10 w-full">
        <header className="mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300 flex items-center gap-3 drop-shadow-sm pb-1">
            {t('insights.title')}
            <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
          </h1>
          <p className="text-slate-400 mt-2 font-medium tracking-wide">{t('insights.subtitle')}</p>
        </header>

        {loading ? (
          <div className="bg-slate-900/40 backdrop-blur-2xl p-16 rounded-[2rem] border border-white/5 shadow-2xl flex flex-col items-center justify-center min-h-[400px] animate-in fade-in">
            <RefreshCcw className="w-12 h-12 text-indigo-400 animate-spin mb-6 drop-shadow-lg" />
            <h3 className="text-2xl font-bold text-white tracking-tight">{t('insights.analyzing')}</h3>
            <p className="text-slate-400 mt-3 text-center max-w-md text-sm">{t('insights.analyzingDesc')}</p>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {error && (
              <div className="p-5 bg-red-900/20 backdrop-blur-xl text-red-300 rounded-2xl border border-red-500/20 shadow-lg flex items-center gap-3">
                <span className="text-xl">⚠️</span> {error}
              </div>
            )}
            
            {/* The Huge AI Insights Split Card */}
            <div className="bg-slate-900/40 backdrop-blur-2xl rounded-[2rem] border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col md:flex-row relative group">
              
              {/* Left Side: Deep Blue AI Badge */}
              <div className="relative md:w-1/3 p-10 flex flex-col justify-center border-r border-white/5 bg-gradient-to-br from-indigo-900/50 to-blue-900/20 overflow-hidden">
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-500/20 blur-[60px] rounded-full pointer-events-none transition-opacity group-hover:bg-indigo-500/30" />
                <div className="relative z-10 hidden md:block">
                  <div className="w-20 h-20 bg-indigo-500/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-indigo-400/30 mb-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                    <Bot className="w-10 h-10 text-indigo-300" />
                  </div>
                  <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight leading-snug">{t('insights.impactReport')}</h2>
                  <div className="inline-block px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-semibold rounded-lg shadow-inner">
                    {t('insights.generatedFor', { name: user.name })}
                  </div>
                </div>
              </div>
              
              {/* Right Side: Generated AI Text */}
              <div className="p-10 md:w-2/3 bg-slate-900/20 relative z-10 flex items-center min-h-[300px]">
                <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap text-[15px] font-medium w-full">
                  {insight?.analysis || "AI Engine was unable to generate a response. Please check your API keys."}
                </div>
              </div>
            </div>

            {/* Newly Updated Schemes Sub-section */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-4 tracking-tight">
                {t('insights.newlyUpdated')}
                <span className="h-px bg-white/10 flex-1 rounded"></span>
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {insight?.schemes?.map(scheme => (
                  <div key={scheme._id} className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-[1.5rem] border border-white/5 shadow-xl hover:-translate-y-1 hover:border-white/10 transition-all duration-300 relative overflow-hidden group">
                     {/* Ambient Card Backlight */}
                    <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-emerald-500/10 blur-[40px] rounded-full group-hover:bg-emerald-500/20 transition-all pointer-events-none" />
                    
                    <h4 className="text-xl font-bold text-white mb-2 relative z-10 tracking-tight">{scheme.name}</h4>
                    <p className="text-sm text-slate-400 mb-6 relative z-10 leading-relaxed">{scheme.description}</p>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 text-emerald-300 text-xs font-bold uppercase tracking-wider rounded-lg border border-emerald-500/20 relative z-10 shadow-inner">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {t('insights.benefit')} {scheme.benefitAmount}
                    </div>
                  </div>
                ))}
                {!insight?.schemes?.length && (
                  <div className="p-8 bg-slate-900/30 backdrop-blur-md rounded-2xl border border-white/5 border-dashed">
                    <p className="text-slate-500 italic text-center font-medium">{t('insights.noNewSchemes')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetInsights;
