import React, { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';
import {
  ShieldAlert, ShieldCheck, Activity, Bell, TrendingUp, AlertOctagon, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { dashboardService } from '../services/api';
import {
  demoDashboardStats, demoTimeline, demoLiveFeed, demoTransactions
} from '../data/demoData';
import StatCard from '../components/common/StatCard';
import RiskBadge from '../components/common/RiskBadge';

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'];

export default function DashboardPage() {
  const [stats, setStats] = useState(demoDashboardStats);
  const [timeline, setTimeline] = useState(demoTimeline);
  const [feed, setFeed] = useState(demoLiveFeed);
  const [transactions, setTransactions] = useState(demoTransactions.slice(0, 10));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const statsData = await dashboardService.getStats();
        if (statsData) setStats(statsData);

        const timelineData = await dashboardService.getTimeline();
        if (timelineData) {
          if (Array.isArray(timelineData)) {
            setTimeline(timelineData);
          } else if (timelineData.timeline && Array.isArray(timelineData.timeline)) {
            setTimeline(timelineData.timeline);
          }
        }

        const feedData = await dashboardService.getLiveFeed();
        if (feedData) setFeed(feedData);
      } catch (e) {
        console.log('Using fallback demo data for dashboard');
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const threatSeverityData = [
    { name: 'Critical', value: 12 },
    { name: 'High', value: 28 },
    { name: 'Medium', value: 45 },
    { name: 'Low', value: 82 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <div>
          <h2 className="text-xl font-bold text-white">TrustShield Cybersecurity Command Center</h2>
          <p className="text-sm text-slate-400 mt-1">Real-time correlation of banking transaction anomalies and network threats.</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-800/50 border border-slate-700/50 px-4 py-2 rounded-xl">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">All Systems Operational</span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Cyber Threats Blocked"
          value={stats.threats_blocked.toLocaleString()}
          icon={ShieldCheck}
          trend={stats.threats_trend}
          variant="cyan"
        />
        <StatCard
          label="Fraud Prevented (INR)"
          value={formatCurrency(stats.fraud_prevented_amount)}
          icon={TrendingUp}
          trend={stats.fraud_trend}
          variant="emerald"
        />
        <StatCard
          label="Active Alerts"
          value={stats.active_alerts}
          icon={Bell}
          trend={stats.alerts_trend}
          variant="amber"
        />
        <StatCard
          label="Unified System Risk"
          value={`${stats.system_risk_score}/100`}
          icon={Activity}
          trend={stats.risk_trend}
          variant={stats.system_risk_score > 60 ? 'red' : stats.system_risk_score > 30 ? 'amber' : 'emerald'}
        />
      </div>

      {/* Row 2: Threat Timeline & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Threat Timeline */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-white">Correlated Threat Timeline (30 Days)</h3>
            <span className="text-xs text-slate-500">Security Events Severity Matrix</span>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeline}>
                <defs>
                  <linearGradient id="colorCrit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Area type="monotone" dataKey="critical" stroke="#ef4444" fillOpacity={1} fill="url(#colorCrit)" name="Critical" />
                <Area type="monotone" dataKey="high" stroke="#f59e0b" fillOpacity={1} fill="url(#colorHigh)" name="High" />
                <Area type="monotone" dataKey="medium" stroke="#3b82f6" fillOpacity={1} fill="url(#colorMed)" name="Medium" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Threat Distribution */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-6">Threat Severity Share</h3>
            <div className="h-[200px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={threatSeverityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {threatSeverityData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute text-center">
                <span className="block text-2xl font-bold text-white">167</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest">Active IOCs</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 text-center mt-4">
            {threatSeverityData.map((item, index) => (
              <div key={item.name}>
                <span className="block text-xs font-semibold text-slate-300">{item.value}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider" style={{ color: COLORS[index] }}>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Live Feed & Transaction Anomaly */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Feed */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <h3 className="text-base font-bold text-white">Live AI Threat & Transaction Correlation Feed</h3>
            </div>
            <span className="text-xs text-slate-500">Auto-updating signals</span>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[350px] space-y-3 pr-2">
            {feed.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-3 bg-slate-900/50 border border-slate-800 rounded-xl flex items-start gap-4 hover:border-slate-700/50 transition-all"
              >
                <div className={`p-2 rounded-lg ${
                  event.severity === 'critical' ? 'bg-red-500/10 text-red-400' :
                  event.severity === 'high' ? 'bg-amber-500/10 text-amber-400' :
                  event.severity === 'medium' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-500/10 text-slate-400'
                }`}>
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-white truncate">{event.title}</h4>
                    <span className="text-[10px] text-slate-500 whitespace-nowrap">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{event.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[9px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full font-mono uppercase">{event.source}</span>
                    <RiskBadge level={event.severity as any} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Transaction Anomaly Chart */}
        <div className="glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-bold text-white">Risk Score Distribution</h3>
            <span className="text-xs text-slate-500">Transaction Monitoring</span>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={transactions.map(t => ({ id: t.id.replace('tx', ''), score: t.risk_score }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="id" stroke="#64748b" fontSize={11} label={{ value: 'TX Index', position: 'insideBottom', offset: -5 }} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Line type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={2} activeDot={{ r: 8 }} name="Risk Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="p-3 bg-cyan-500/5 border border-cyan-500/10 rounded-xl mt-4">
            <p className="text-xs text-cyan-400/90 leading-relaxed text-center">
              Transactions exceeding risk threshold (75+) automatically trigger SMS, UPI, or Account freezes.
            </p>
          </div>
        </div>
      </div>

      {/* Row 4: Flagged transactions */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-6">Recent Flagged Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="py-3 px-4">TX ID</th>
                <th className="py-3 px-4">Sender</th>
                <th className="py-3 px-4">Receiver</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Risk Score</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {demoTransactions.slice(0, 5).map((txn) => (
                <tr key={txn.id} className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-cyan-400 text-xs">{txn.id}</td>
                  <td className="py-3.5 px-4 text-white font-medium">{txn.sender}</td>
                  <td className="py-3.5 px-4 text-slate-300 font-mono text-xs">{txn.receiver}</td>
                  <td className="py-3.5 px-4 text-white font-semibold">
                    {formatCurrency(txn.amount)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-mono">{txn.channel}</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`font-semibold ${txn.risk_score > 75 ? 'text-red-400' : txn.risk_score > 40 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {txn.risk_score}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                      txn.status === 'blocked' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      txn.status === 'flagged' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
