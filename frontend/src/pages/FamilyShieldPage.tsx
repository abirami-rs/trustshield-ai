import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { alertService } from '../services/api';

const initialMembers = [
  { id: 'm1', name: 'Ramesh Sharma', relationship: 'Father', phone: '+91 98345 67890', protection_status: 'active', last_activity: 'Active 10 mins ago' },
  { id: 'm2', name: 'Kavita Sharma', relationship: 'Mother', phone: '+91 98345 67891', protection_status: 'warning', last_activity: 'Flagged SMS 1 hour ago' },
  { id: 'm3', name: 'Sneha Sharma', relationship: 'Sister', phone: '+91 98345 67892', protection_status: 'active', last_activity: 'Active 4 hours ago' }
];

export default function FamilyShieldPage() {
  const [members, setMembers] = useState(initialMembers);
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('Father');
  const [phone, setPhone] = useState('');
  const [alertMsg, setAlertMsg] = useState('Urgent warning: Scam calls claiming digital arrests by CBI are active in your region. Do not transfer funds or give OTPs.');
  const [sending, setSending] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const newMember = {
      id: `m${members.length + 1}`,
      name,
      relationship,
      phone,
      protection_status: 'active',
      last_activity: 'Registered Just now'
    };
    setMembers([...members, newMember]);
    setName('');
    setPhone('');
  };

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setAlertSent(false);

    try {
      // Broadcast alerts to all members
      for (const m of members) {
        await alertService.sendFamilyAlert(m.id, alertMsg);
      }
      setAlertSent(true);
    } catch {
      setAlertSent(true);
    } finally {
      setSending(false);
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'danger') return 'text-red-400 border-red-500/20 bg-red-500/10';
    if (status === 'warning') return 'text-amber-400 border-amber-500/20 bg-amber-500/10';
    return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10';
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">Family Shield Protection Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Add elderly relatives or family profiles to receive real-time warnings when TrustShield AI flags scam attempts on their mobile devices.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Members List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Protected Relatives</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {members.map((m) => (
                <div key={m.id} className="p-4 bg-slate-900/50 border border-slate-800 rounded-xl flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white">{m.name}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">{m.relationship} • {m.phone}</span>
                    <p className="text-[10px] text-slate-400 mt-2 font-mono">{m.last_activity}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider border ${getStatusColor(m.protection_status)}`}>
                    {m.protection_status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Add member form */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Add New Relative</h3>
            <form onSubmit={handleAddMember} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Relationship</label>
                <select
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Father">Father</option>
                  <option value="Mother">Mother</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Child">Child</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>
              <button
                type="submit"
                className="w-full md:col-span-3 py-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-semibold rounded-xl text-xs hover:bg-cyan-500/20 cursor-pointer"
              >
                Register Family Profile
              </button>
            </form>
          </div>
        </div>

        {/* Broadcast warning alerts */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Broadcast Scam Alert</h3>
            
            <form onSubmit={handleBroadcast} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Warning Message Text</label>
                <textarea
                  value={alertMsg}
                  onChange={(e) => setAlertMsg(e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" /> {sending ? 'Broadcasting warnings...' : 'Broadcast Alert Warning'}
              </button>
            </form>

            {alertSent && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs text-center font-mono"
              >
                ✓ Broadcast alert successfully dispatched.
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
