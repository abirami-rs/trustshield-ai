import { useState } from 'react';
import { Shield, AlertOctagon, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { alertService } from '../services/api';

export default function SettingsPage() {
  const [profileName, setProfileName] = useState('Arjun Sharma');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [shakeEnabled, setShakeEnabled] = useState(true);
  const [shakeSensitivity, setShakeSensitivity] = useState('medium');
  const [contacts, setContacts] = useState('Father (+91 98345 67890), Mother (+91 98345 67891)');
  const [shakeModal, setShakeModal] = useState(false);
  const [simulating, setSimulating] = useState(false);

  const handleSimulateShake = async () => {
    setSimulating(true);
    try {
      await alertService.triggerEmergency();
      setTimeout(() => {
        setShakeModal(true);
        setSimulating(false);
      }, 1000);
    } catch {
      setShakeModal(true);
      setSimulating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">TrustShield Settings</h2>
        <p className="text-sm text-slate-400 mt-1">Configure emergency protection thresholds, biometrics verification, and family alert linkages.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Menu List */}
        <div className="glass-card p-6 rounded-2xl space-y-4 h-fit">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 font-mono">System Preferences</h3>
          {[
            { name: 'Account Profile', icon: User },
            { name: 'Threat Preferences', icon: Shield },
            { name: 'Emergency shake mode', icon: AlertOctagon },
            { name: 'Family Shield alerts', icon: Heart }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-center gap-3 p-3 bg-slate-900/30 hover:bg-slate-900/80 rounded-xl cursor-pointer text-xs font-semibold text-slate-300 transition-colors">
                <Icon className="w-4 h-4 text-cyan-400" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>

        {/* Configurations Panels */}
        <div className="md:col-span-2 space-y-6">
          {/* Profile settings */}
          <div className="glass-card p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">User Profile</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Display Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Primary phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Emergency Shake settings */}
          <div className="glass-card p-6 rounded-2xl space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Emergency Shake Mode</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">Instantly lock all outgoing debits when shaking device under pressure.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={shakeEnabled}
                  onChange={(e) => setShakeEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-800 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500" />
              </label>
            </div>

            {shakeEnabled && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 border-t border-slate-800/80 pt-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Accelerometer Sensitivity</label>
                  <div className="flex gap-2">
                    {['low', 'medium', 'high'].map((sens) => (
                      <button
                        key={sens}
                        onClick={() => setShakeSensitivity(sens)}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-all ${
                          shakeSensitivity === sens
                            ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]'
                            : 'border-slate-850 bg-slate-900/40 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {sens}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Emergency SMS Contacts</label>
                  <input
                    type="text"
                    value={contacts}
                    onChange={(e) => setContacts(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSimulateShake}
                    disabled={simulating}
                    className="w-full py-3 bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.05)]"
                  >
                    <AlertOctagon className="w-4 h-4 animate-pulse" />
                    {simulating ? 'Processing emergency sensors...' : 'Simulate Accelerometer Shake Event'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Emergency Modal Notification */}
      <AnimatePresence>
        {shakeModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setShakeModal(false)}
              className="fixed inset-0 bg-black z-55"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 m-auto w-full max-w-md h-fit bg-slate-900 border border-red-500/40 shadow-2xl p-6 rounded-2xl z-60 text-center space-y-6"
            >
              <div className="inline-flex p-4 bg-red-500/10 border border-red-500/30 rounded-full text-red-400 shadow-[0_0_30px_rgba(239,68,68,0.4)] animate-bounce">
                <AlertOctagon className="w-12 h-12" />
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-red-400 uppercase tracking-wide">EMERGENCY PROTOCOL ACTIVED</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  All outgoing debits and UPI requests on phone account <span className="font-mono text-white">{phone}</span> have been auto-frozen.
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Bank Gateways:</span>
                  <span className="text-red-400 font-bold uppercase">Blocked</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Alert Dispatch:</span>
                  <span className="text-emerald-400 font-bold uppercase">Sent to Contacts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sensors Triggers:</span>
                  <span className="text-white font-mono">18.4 m/s² (Shake)</span>
                </div>
              </div>

              <button
                onClick={() => setShakeModal(false)}
                className="w-full py-2.5 bg-red-500 text-white hover:bg-red-600 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
              >
                Deactivate Emergency Hold
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
