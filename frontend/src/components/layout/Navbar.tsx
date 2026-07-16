import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Bell, AlertOctagon, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

const breadcrumbMap: Record<string, string> = {
  '/': 'Dashboard',
  '/threats': 'Threat Intelligence',
  '/fraud': 'Fraud Detection',
  '/verify/caller': 'Caller Verification',
  '/verify/sms': 'SMS Verification',
  '/scams': 'Scam Detection',
  '/live-scoring': 'Live Scoring',
  '/scanners': 'Scanners',
  '/graph': 'Graph Intelligence',
  '/quantum': 'Quantum Risk',
  '/analytics': 'Security Analytics',
  '/simulator': 'Fraud Simulator',
  '/family': 'Family Shield',
  '/settings': 'Settings',
};

export default function Navbar() {
  const location = useLocation();
  const { activeAlerts } = useStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const pageName = breadcrumbMap[location.pathname] || 'Dashboard';

  return (
    <header className="h-16 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500">TrustShield AI</span>
        <ChevronRight className="w-3 h-3 text-slate-600" />
        <span className="text-cyan-400 font-medium">{pageName}</span>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search threats, cases, scans..."
            className="w-64 pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-cyan-500/30 transition-all"
          >
            <Bell className="w-5 h-5 text-slate-400" />
            {activeAlerts > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-pulse"
              >
                {activeAlerts > 9 ? '9+' : activeAlerts}
              </motion.span>
            )}
          </button>
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden"
              >
                <div className="p-3 border-b border-slate-700/50 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs text-cyan-400 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {['APT-29 C2 blocked', 'UPI fraud prevented ₹4.85L', 'New phishing domain detected', 'SIM swap alert - Sneha R.', 'Model v3.7.2 deployed'].map((msg, i) => (
                    <div key={i} className="p-3 border-b border-slate-800/50 hover:bg-slate-800/50 cursor-pointer transition-colors">
                      <p className="text-sm text-slate-300">{msg}</p>
                      <p className="text-xs text-slate-500 mt-1">{i + 1}h ago</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center">
                  <button className="text-xs text-cyan-400 hover:underline">View all alerts</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Emergency button */}
        <button className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm font-semibold hover:bg-red-500/20 hover:border-red-500/50 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all flex items-center gap-2">
          <AlertOctagon className="w-4 h-4" />
          <span className="hidden sm:inline">Emergency</span>
        </button>

        {/* User avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white cursor-pointer hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
          A
        </div>
      </div>
    </header>
  );
}
