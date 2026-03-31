import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck, Loader2, Mail, Lock } from 'lucide-react';
import Login3DScene from '../components/Login3DScene';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    const res = await login(email, password);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setError(res.message || 'Login failed');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#020617] font-sans">
      
      {/* Dynamic 3D Environment Background covering the entire screen */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Login3DScene />
      </div>

      {/* Inline styles for custom gentle floating animation */}
      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .animate-float {
          animation: float-gentle 6s ease-in-out infinite;
        }
      `}</style>

      {/* Floating UI Container pushed to the right on Desktop, centered on mobile */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex justify-center md:justify-end">
        
        {/* The floating wrapper */}
        <div className="w-full max-w-md animate-float mt-10 md:mt-0">
          
          {/* Glassmorphic Dark UI Card */}
          <div className="bg-white/10 dark:bg-slate-900/30 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-[0_0_40px_rgba(30,58,138,0.3)]">
            
            {/* Header branding */}
            <div className="flex flex-col items-center mb-8">
              <Link to="/" className="flex items-center gap-3 mb-4 group decoration-transparent">
                <div className="p-3 bg-blue-600/90 backdrop-blur-md rounded-2xl shadow-lg shadow-blue-500/40 group-hover:scale-105 transition-transform duration-300">
                   <ShieldCheck className="h-8 w-8 text-white" />
                </div>
              </Link>
              <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight text-center drop-shadow-sm">Welcome back</h2>
              <p className="text-slate-300/80 text-sm text-center">Enter your credentials to access your insights.</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 backdrop-blur-md text-red-100 text-sm rounded-xl border border-red-500/30 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
                <span className="mt-0.5">⚠️</span>
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-200 pl-1">Email address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                  <input 
                    type="email" 
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-transparent text-white transition-all shadow-inner placeholder:text-slate-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center pl-1 pr-1">
                  <label className="text-sm font-semibold text-slate-200">Password</label>
                  <Link to="#" className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">Forgot password?</Link>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-blue-400 transition-colors pointer-events-none" />
                  <input 
                    type="password" 
                    required
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-transparent text-white transition-all shadow-inner placeholder:text-slate-500"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 disabled:opacity-70 disabled:shadow-none flex justify-center items-center mt-2 border border-blue-400/20 backdrop-blur-sm group hover:-translate-y-0.5"
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin"/> : 'Sign in to Dashboard'}
              </button>
            </form>
            
            <p className="mt-8 text-center text-sm text-slate-300">
              Don't have an account? <Link to="/signup" className="text-white font-semibold hover:underline decoration-blue-400 underline-offset-4 transition-all hover:text-blue-200">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
