import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Filter, ExternalLink, Activity } from 'lucide-react';
import AmbientStars from '../components/AmbientStars';

const Schemes = () => {
  const { t } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/schemes');
        setSchemes(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSchemes();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#020617] font-sans text-slate-200 selection:bg-blue-500/30">
      
      <AmbientStars />

      {/* Deep spatial background linking the entire app aesthetic */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-[#0f172a] to-slate-900/20 pointer-events-none" />
      
      <Sidebar />
      
      <div className="ml-64 flex-1 p-8 relative z-10 w-full max-w-[1600px] mx-auto">
        <header className="mb-10 flex justify-between items-end animate-in fade-in slide-in-from-top-4 duration-500">
          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300 drop-shadow-sm pb-1">
              {t('schemes.title')}
            </h1>
            <p className="text-slate-400 mt-2 font-medium">{t('schemes.subtitle')}</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-xl text-slate-300 shadow-lg hover:bg-white/10 hover:-translate-y-0.5 transition-all group">
            <Filter className="w-4 h-4 text-blue-400 group-hover:text-blue-300" /> 
            <span className="font-semibold">{t('schemes.filter')}</span>
          </button>
        </header>

        {loading ? (
          <div className="flex flex-col items-center justify-center p-24 h-64 gap-4 animate-in fade-in opacity-80">
            <Activity className="w-12 h-12 text-blue-500 animate-pulse" />
            <p className="text-slate-400 font-medium tracking-widest uppercase text-sm">Validating Eligibility Matrix...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schemes.map((scheme, index) => (
              <div 
                key={scheme._id} 
                className="bg-slate-900/40 backdrop-blur-xl rounded-[1.5rem] border border-white/5 p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 flex flex-col group relative overflow-hidden animate-in fade-in slide-in-from-bottom-8"
                style={{ animationFillMode: 'both', animationDelay: `${index * 100}ms` }}
              >
                {/* Subtle gradient splash rendering behind card content */}
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-blue-500/10 blur-[50px] rounded-full pointer-events-none transition-opacity duration-500 group-hover:bg-blue-500/20" />
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase rounded-lg tracking-wider shadow-inner">
                    {scheme.category}
                  </span>
                  {scheme.isNewScheme && (
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-bold uppercase rounded-lg tracking-wider shadow-inner flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      New
                    </span>
                  )}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-blue-300 transition-colors relative z-10 leading-snug">
                  {scheme.name}
                </h3>
                <p className="text-sm text-slate-400 mb-8 flex-1 leading-relaxed relative z-10">
                  {scheme.description}
                </p>
                
                <div className="border-t border-white/5 pt-6 mt-auto relative z-10 flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-300">{t('schemes.benefit')}</p>
                    <span className="text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20 shadow-inner">
                      {scheme.benefitAmount}
                    </span>
                  </div>
                  
                  <a href={scheme.applyLink} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-white font-semibold transition-all group/btn hover:border-white/20 shadow-lg">
                    {t('schemes.apply')} <ExternalLink className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-colors" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schemes;
