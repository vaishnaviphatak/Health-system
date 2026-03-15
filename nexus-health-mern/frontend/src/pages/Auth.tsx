import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Camera, User, Mail, Lock, LogIn, UserPlus, Activity, ShieldCheck, Contact, ArrowRight, X } from 'lucide-react';

const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Doctor' });
  const [showAccountSelector, setShowAccountSelector] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, socialLogin } = useAuth();

  const mockAccounts = [
    { name: 'Dr. Sterling Sterling', email: 'sterling@clinic.com', img: 'https://i.pravatar.cc/150?u=sterling' },
    { name: 'Hospital Staff ID', email: 'staff@nexushealth.com', img: 'https://i.pravatar.cc/150?u=staff' },
    { name: 'Patient Personal', email: 'patient@health.com', img: 'https://i.pravatar.cc/150?u=patient' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData);
      }
    } catch (err: any) {
      setError(err.response?.data?.msg || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 blur-[150px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-2xl shadow-blue-900/50 mb-6">
            <ShieldCheck className="text-white w-8 h-8" />
          </div>
        </div>

        <div className="glass-card rounded-[40px] p-10 border-white/5 relative overflow-hidden">
          <div className="flex bg-slate-800/50 p-1.5 rounded-2xl mb-8">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${isLogin ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
               className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${!isLogin ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
            >
              Join Platform
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Full Name</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                        <User size={18} />
                      </div>
                      <input 
                        className="w-full bg-slate-900 border border-slate-800 text-white pl-11 pr-4 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all placeholder:text-slate-700 font-medium" 
                        placeholder="Dr. Sterling"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  {/* Role Field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Specialized Role</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                        <Activity size={18} />
                      </div>
                      <select 
                        className="w-full bg-slate-900 border border-slate-800 text-white pl-11 pr-4 py-3.5 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all font-medium appearance-none"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        required
                      >
                        <option value="Doctor">Clinical Doctor</option>
                        <option value="Staff">Medical Staff</option>
                        <option value="Patient">Patient Portal</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="email" required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-950/50 border border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-600/50 outline-none transition-all text-white font-medium"
                  placeholder="name@clinic.com"
                  value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Secured Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="password" required
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-950/50 border border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-600/50 outline-none transition-all text-white font-medium"
                  placeholder="••••••••"
                  value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-xs font-bold text-center bg-red-400/10 py-2 rounded-lg">{error}</p>}

            <button 
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-[24px] font-bold transition-all shadow-xl shadow-blue-900/40 mt-4 flex items-center justify-center gap-2 group border-t border-white/10"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Authenticate Session' : 'Create Clinician ID'}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 space-y-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-800"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
                <span className="bg-[#0f172a] px-4 text-slate-500">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={() => setShowAccountSelector('Google')}
                className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all group"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                <span className="text-sm font-bold text-slate-300">Google</span>
              </button>
              <button 
                type="button"
                onClick={() => setShowAccountSelector('Apple')}
                className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all group"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.96.95-2.44 2.01-4.4 2.01-2.03 0-3.1-.96-4.63-.96-1.54 0-2.88.96-4.51.96-1.85 0-3.66-1.47-5.18-4.22C-3.21 15.31-3.21 10.33-1.07 7.42c1.4-1.88 3.33-2.9 5.25-2.9 1.49 0 2.88.85 3.94.85 1.06 0 1.9-.85 3.82-.85a5.53 5.53 0 014.2 2.22c-3.14 1.88-2.62 6.07.49 7.41-.65 1.95-1.8 3.89-3.4 5.48h-.28zM12.03 4.41C12.03 2.03 14.13 0 16.58 0c0 2.44-2.11 4.54-4.55 4.54v-.13z" />
                </svg>
                <span className="text-sm font-bold text-slate-300">Apple</span>
              </button>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-xs font-medium">By authenticating, you agree to our HIPPA clinical protocols.</p>
          </div>
        </div>
      </motion.div>

      {/* Account Selector Modal */}
      <AnimatePresence>
        {showAccountSelector && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-[40px] w-full max-w-sm overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5 text-center">
                <div className="w-full">
                  <h2 className="text-xl font-display font-bold text-white tracking-tight">Sign in with {showAccountSelector}</h2>
                  <p className="text-xs text-slate-500 font-medium mt-1">Select an account to continue to Nexus Health</p>
                </div>
                <button onClick={() => setShowAccountSelector(null)} className="absolute top-6 right-6 p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-3">
                {mockAccounts.map((account) => (
                  <button 
                    key={account.email}
                    onClick={() => {
                      socialLogin(showAccountSelector!, { name: account.name, email: account.email });
                      setShowAccountSelector(null);
                    }}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all group text-left"
                  >
                    <img src={account.img} alt={account.name} className="w-10 h-10 rounded-full border border-white/10" />
                    <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-bold text-white truncate">{account.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{account.email}</p>
                    </div>
                  </button>
                ))}
                
                <button className="w-full flex items-center gap-4 p-4 rounded-2xl bg-slate-800/30 text-slate-400 hover:text-white transition-all text-sm font-bold">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/5">
                    <UserPlus size={18} />
                  </div>
                  Use another account
                </button>
              </div>

              <div className="p-6 bg-white/5 text-center">
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  To continue, {showAccountSelector} will share your name, email address, and profile picture with Nexus Health.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Auth;
