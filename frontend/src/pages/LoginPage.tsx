import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, KeyRound, Mail, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { authService } from '../services/api';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@trustshield.ai');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAuthenticated, setUser } = useStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Attempt API call, fallback to demo credentials if backend is down
      const data = await authService.login(email, password);
      
      if (data && data.access_token) {
        localStorage.setItem('trustshield_token', data.access_token);
        // fetch user profile
        const userProfile = await authService.getMe();
        if (userProfile) {
          setUser(userProfile);
        }
        setAuthenticated(true);
        navigate('/');
      } else {
        // Fallback to local auth for demo/hackathon completeness
        if (email === 'admin@trustshield.ai' && password === 'admin123') {
          setAuthenticated(true);
          navigate('/');
        } else {
          setError('Invalid email or password. Use admin@trustshield.ai / admin123');
        }
      }
    } catch (err) {
      setError('Connection error. Falling back to offline demo mode...');
      setTimeout(() => {
        setAuthenticated(true);
        navigate('/');
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center relative overflow-hidden cyber-grid-bg p-4">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md glass-card p-8 rounded-2xl relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.4)] mb-4 animate-pulse-glow">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide">TrustShield AI</h1>
          <p className="text-sm text-slate-400 mt-1">AI-Powered Banking Cybersecurity & Fraud Prevention</p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-slate-600"
                placeholder="enter email..."
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Security Key / Password</label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition-all placeholder-slate-600"
                placeholder="enter password..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            {loading ? 'Verifying Credentials...' : 'Authenticate Shield'}
          </button>
        </form>

        {/* Demo hints */}
        <div className="mt-8 text-center border-t border-slate-800/80 pt-6">
          <p className="text-xs text-slate-500">
            Hackathon Demo Account Details:
            <span className="block font-mono text-cyan-400 mt-1">admin@trustshield.ai / admin123</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
