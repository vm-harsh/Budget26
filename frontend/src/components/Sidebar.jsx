import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, List, Star, TrendingUp, LogOut, ShieldCheck, Globe } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

const Sidebar = () => {
  const { logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: t('sidebar.dashboard'), path: '/dashboard', icon: Home },
    { name: t('sidebar.schemes'), path: '/schemes', icon: List },
    { name: t('sidebar.recommendations'), path: '/recommendations', icon: Star },
    { name: t('sidebar.budgetInsights'), path: '/budget', icon: TrendingUp },
  ];

  const toggleLanguage = () => {
    const newLang = (i18n.language && i18n.language.startsWith('hi')) ? 'en' : 'hi';
    i18n.changeLanguage(newLang);
    localStorage.setItem('appLang', newLang);
  };

  return (
    <div className="w-64 bg-slate-50/10 dark:bg-slate-950/40 backdrop-blur-2xl border-r border-slate-200/20 dark:border-white/10 h-screen flex flex-col fixed left-0 top-0 transition-all duration-300 z-50 shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
      <div className="p-6 flex items-center justify-between border-b border-slate-200/20 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600/90 rounded-xl shadow-lg shadow-blue-500/30">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white drop-shadow-sm">Budget AI</span>
        </div>
      </div>
      <div className="flex-1 py-6 flex flex-col gap-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-semibold relative group overflow-hidden ${
                isActive 
                  ? 'bg-blue-600/20 text-blue-700 dark:text-blue-400 border border-blue-500/20 dark:border-blue-500/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-900/5 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent hover:border-slate-900/5 dark:hover:border-white/5'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent pointer-events-none" />
              )}
              <Icon className={`h-5 w-5 relative z-10 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-500 group-hover:text-blue-600 dark:group-hover:text-blue-300'}`} />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </div>
      <div className="p-4 border-t border-slate-200/20 dark:border-white/10 space-y-3">
        <button
          onClick={toggleLanguage}
          className="flex items-center justify-between px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-white/10 transition-all w-full group"
        >
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors" />
            {i18n.language && i18n.language.startsWith('hi') ? 'हिंदी' : 'English'}
          </div>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-white/10 border border-slate-300/50 dark:border-white/10 px-2 py-1 rounded shadow-inner">
            {i18n.language && i18n.language.startsWith('hi') ? 'EN' : 'HI'}
          </span>
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-700 dark:hover:text-red-300 border border-transparent dark:hover:border-red-500/20 w-full group"
        >
          <LogOut className="h-5 w-5 text-red-500/70 group-hover:text-red-500 dark:group-hover:text-red-400 transition-transform group-hover:-translate-x-1" />
          {t('sidebar.logout')}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
