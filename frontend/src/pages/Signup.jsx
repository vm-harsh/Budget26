import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ShieldCheck, Loader2 } from 'lucide-react';
import Login3DScene from '../components/Login3DScene';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', age: '', gender: 'Male', state: '', city: '', occupation: 'student', salary: '', category: 'General'
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    // Parse numeric fields
    const dataToSubmit = {
      ...formData,
      age: parseInt(formData.age),
      salary: parseInt(formData.salary) || 0
    };

    const res = await register(dataToSubmit);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setError(res.message || 'Registration failed');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-x-hidden overflow-y-auto bg-[#020617] font-sans pt-6 pb-6 lg:py-0">
      
      {/* 3D Immersive Background */}
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Login3DScene />
      </div>

      {/* Floating animation keyframes tailored specifically for the Signup form */}
      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float-gentle 8s ease-in-out infinite;
        }
      `}</style>
      
      {/* Pushed further right by leveraging max-w-7xl with right padding/margin */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:pr-8 xl:pr-16 flex justify-center lg:justify-end items-center min-h-screen">
        
        {/* Narrowed form width to prevent overlap on smaller desktop screens */}
        <div className="w-full max-w-[34rem] animate-float">
          
          <div className="bg-white/10 dark:bg-slate-900/40 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[1.5rem] p-6 lg:p-8 shadow-[0_0_40px_rgba(30,58,138,0.3)]">
            
            {/* Tighter Header */}
            <div className="flex flex-col items-center mb-6">
              <Link to="/" className="flex items-center gap-2 mb-3 group decoration-transparent">
                <div className="p-2.5 bg-blue-600/90 backdrop-blur-md rounded-2xl shadow-lg shadow-blue-500/40 group-hover:scale-105 transition-transform duration-300">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
              </Link>
              <h2 className="text-2xl font-extrabold text-white mb-1 tracking-tight text-center drop-shadow-sm">Create account</h2>
              <p className="text-slate-300/80 text-xs text-center">Eligibility parameters required for AI analysis.</p>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 backdrop-blur-md text-red-100 text-sm rounded-xl border border-red-500/30 flex items-start gap-2">
                <span className="mt-0.5">⚠️</span>
                <p>{error}</p>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Tighter grid spacing to squeeze vertical height */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Full Name</label>
                  <input name="name" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="John Doe" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Email address</label>
                  <input type="email" name="email" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="you@example.com" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Password</label>
                  <input type="password" name="password" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="••••••••" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Age</label>
                  <input type="number" name="age" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="Years" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">State</label>
                  <input name="state" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="e.g. Maharashtra" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">City</label>
                  <input name="city" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="e.g. Mumbai" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Occupation</label>
                  <select name="occupation" className="w-full px-3 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner [&>option]:bg-slate-900" onChange={handleChange} value={formData.occupation}>
                    <option value="student">Student</option>
                    <option value="job">Job</option>
                    <option value="business">Business</option>
                    <option value="farmer">Farmer</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Annual Salary (₹)</label>
                  <input type="number" name="salary" required className="w-full px-4 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner placeholder:text-slate-500" onChange={handleChange} placeholder="500000" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Category</label>
                  <select name="category" className="w-full px-3 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner [&>option]:bg-slate-900" onChange={handleChange} value={formData.category}>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[13px] font-semibold text-slate-200 pl-1">Gender</label>
                  <select name="gender" className="w-full px-3 py-2 bg-slate-900/40 border border-slate-700/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/60 text-sm text-white transition-all shadow-inner [&>option]:bg-slate-900" onChange={handleChange} value={formData.gender}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-blue-600/90 hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/40 disabled:opacity-70 flex justify-center items-center mt-2 border border-blue-400/30 backdrop-blur-sm group hover:-translate-y-0.5"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin"/> : 'Create account'}
              </button>
            </form>
            
            <p className="mt-6 text-center text-[13px] text-slate-300">
              Already have an account? <Link to="/login" className="text-white font-semibold hover:underline decoration-blue-400 underline-offset-4 transition-all hover:text-blue-200">Log in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
