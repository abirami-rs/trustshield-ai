import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ComposedChart, Line, Area, Legend
} from 'recharts';
import { BarChart3, Calendar, FileDown, Shield, TrendingUp, Search } from 'lucide-react';
import { demoTransactions } from '../data/demoData';

const fraudTypeData = [
  { type: 'Digital Arrest', count: 18, amount: 21600000 },
  { type: 'KYC Expiry', count: 35, amount: 6125000 },
  { type: 'UPI Scams', count: 48, amount: 4752000 },
  { type: 'Investment Scams', count: 12, amount: 42000000 },
  { type: 'Courier Package', count: 22, amount: 14300000 }
];

const transactionTrendData = [
  { name: 'Mon', volume: 45000, fraudRate: 0.12 },
  { name: 'Tue', volume: 52000, fraudRate: 0.15 },
  { name: 'Wed', volume: 49000, fraudRate: 0.08 },
  { name: 'Thu', volume: 58000, fraudRate: 0.22 },
  { name: 'Fri', volume: 62000, fraudRate: 0.19 },
  { name: 'Sat', volume: 38000, fraudRate: 0.35 },
  { name: 'Sun', volume: 31000, fraudRate: 0.42 }
];

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');
  const [search, setSearch] = useState('');

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const filteredLogs = demoTransactions.filter(t =>
    t.sender.toLowerCase().includes(search.toLowerCase()) ||
    t.receiver.toLowerCase().includes(search.toLowerCase()) ||
    t.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Security Analytics & Forensic Logs</h2>
          <p className="text-sm text-slate-400 mt-1">Review statistical models of transaction velocities, anomalies, and historical alert distributions.</p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-slate-900 border border-slate-700/50 rounded-xl text-xs text-slate-300 px-3 focus:outline-none focus:border-cyan-500"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <button className="px-4 py-2 bg-slate-900 border border-slate-700/50 rounded-xl text-slate-300 text-xs font-semibold hover:border-cyan-500/30 flex items-center gap-2 cursor-pointer">
            <FileDown className="w-4 h-4" /> Export Ledger
          </button>
        </div>
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fraud Volume by Type */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-sm font-bold text-white mb-6">Syndicate Loss Metrics by Scam Type</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fraudTypeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="type" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} tickFormatter={(v) => `₹${v/100000}L`} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="amount" fill="#06b6d4" name="Amount Blocked / Flagged (INR)">
                  {fraudTypeData.map((entry, index) => (
                    <span key={index} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transaction Volume vs Fraud Rate */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-sm font-bold text-white mb-6">Velocity vs Fraud Anomaly Rate</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={transactionTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis yAxisId="left" stroke="#64748b" fontSize={11} label={{ value: 'Daily TX Volume', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={11} label={{ value: 'Fraud Rate %', angle: 90, position: 'insideRight' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar yAxisId="left" dataKey="volume" fill="#1e293b" name="Volume" />
                <Line yAxisId="right" type="monotone" dataKey="fraudRate" stroke="#ef4444" strokeWidth={2} name="Fraud Rate" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 3: Filterable Transaction Logs */}
      <div className="glass-card p-6 rounded-2xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className="text-base font-bold text-white">Forensic Transaction Registry</h3>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search sender, merchant, TX ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="py-2.5 px-4">TX ID</th>
                <th className="py-2.5 px-4">Sender</th>
                <th className="py-2.5 px-4">Merchant ID</th>
                <th className="py-2.5 px-4">Amount</th>
                <th className="py-2.5 px-4">Risk Score</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((tx) => (
                <tr key={tx.id} className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-cyan-400">{tx.id}</td>
                  <td className="py-3 px-4 text-white font-medium">{tx.sender}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-300">{tx.receiver}</td>
                  <td className="py-3 px-4 text-white font-semibold">{formatCurrency(tx.amount)}</td>
                  <td className="py-3 px-4">
                    <span className={`font-semibold ${tx.risk_score > 75 ? 'text-red-400' : 'text-emerald-400'}`}>{tx.risk_score}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      tx.status === 'blocked' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      tx.status === 'flagged' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500 font-mono">
                    {new Date(tx.timestamp).toLocaleString()}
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
