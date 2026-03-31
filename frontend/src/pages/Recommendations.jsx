import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, ArrowRight, Activity } from 'lucide-react';
import AmbientStars from '../components/AmbientStars';

const Recommendations = () => {
  const { user } = useContext(AuthContext);
  const { t } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/recommendations', config);
        setSchemes(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchRecommendations();
  }, [user]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#020617] font-sans text-slate-200 selection:bg-indigo-500/30">
      
      {/* Dynamic Starfield Integration */}
      <AmbientStars />
      
      {/* Deep spatial background mapping */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-[#0f172a] to-slate-900/20 pointer-events-none" />
      
      <Sidebar />
      <div className="ml-64 flex-1 p-8 relative z-10 w-full max-w-[1400px] mx-auto">
        <header className="mb-10 animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-300 drop-shadow-sm pb-1 flex items-center gap-3">
              {t('recommendations.title')}
              <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
            </h1>
          </div>
          <p className="text-slate-400 font-medium tracking-wide">
            {t('recommendations.subtitle', { age: user.age, salary: user.salary, occupation: user.occupation })}
          </p>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-24 h-64 gap-4 animate-in fade-in opacity-80">
            <Activity className="w-12 h-12 text-indigo-500 animate-pulse" />
            <p className="text-slate-400 font-medium tracking-widest uppercase text-sm">Synthesizing Profile Data...</p>
          </div>
        ) : schemes.length === 0 ? (
          <div className="bg-slate-900/30 backdrop-blur-md p-16 rounded-[2rem] border border-white/5 border-dashed text-center">
            <p className="text-slate-500 italic font-medium">{t('recommendations.noSchemes')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {schemes.map((scheme, index) => (
              <div 
                key={scheme._id} 
                className="bg-slate-900/40 backdrop-blur-xl rounded-[1.5rem] border border-white/5 p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-8"
                style={{ animationFillMode: 'both', animationDelay: `${index * 100}ms` }}
              >
                {/* Ambient glow inside card */}
                <div className="absolute -top-16 -right-16 w-40 h-40 bg-indigo-500/10 blur-[40px] rounded-full pointer-events-none transition-opacity group-hover:bg-indigo-500/20" />
                
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-indigo-300 transition-colors relative z-10 leading-snug">
                  {scheme.name}
                </h3>
                <p className="text-sm text-slate-400 mb-8 flex-1 leading-relaxed relative z-10">
                  {scheme.description}
                </p>
                
                <div className="bg-slate-950/40 p-5 rounded-xl border border-white/5 mb-6 relative z-10 shadow-inner flex items-center justify-between">
                  <span className="block text-xs uppercase font-bold text-slate-500 tracking-wider">
                    {t('recommendations.maxBenefit')}
                  </span>
                  <span className="text-lg font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20 shadow-sm">
                    {scheme.benefitAmount}
                  </span>
                </div>
                
                <a href={scheme.applyLink} target="_blank" rel="noreferrer" className="w-full inline-flex justify-center items-center gap-2 bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 py-3 rounded-xl font-semibold transition-all shadow-lg hover:-translate-y-0.5 group/btn relative z-10">
                  {t('recommendations.checkEligibility')} 
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;
