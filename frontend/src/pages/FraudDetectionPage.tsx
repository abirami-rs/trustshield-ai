import React, { useState, useEffect } from 'react';
import { Search, AlertTriangle, ChevronRight, X, TrendingUp, Activity, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { demoFraudCases } from '../data/demoData';
import { fraudService } from '../services/api';
import RiskBadge from '../components/common/RiskBadge';
import RiskMeter from '../components/common/RiskMeter';

export default function FraudDetectionPage() {
  const [cases, setCases] = useState(demoFraudCases);
  const [activeTab, setActiveTab] = useState<'active' | 'patterns' | 'run'>('active');
  const [selectedCase, setSelectedCase] = useState<typeof demoFraudCases[0] | null>(null);
  const [search, setSearch] = useState('');
  
  // Fraud Detector Form State
  const [accountName, setAccountName] = useState('Rahul Deshmukh');
  const [amount, setAmount] = useState('85000');
  const [channel, setChannel] = useState('UPI');
  const [merchant, setMerchant] = useState('unknown-mule@ybl');
  const [phone, setPhone] = useState('+91 99887 76655');
  const [contextInput, setContextInput] = useState('Late night transaction to a newly added beneficiary with immediate transfer request.');
  const [detectionResult, setDetectionResult] = useState<any>(null);
  const [detecting, setDetecting] = useState(false);

  useEffect(() => {
    async function loadCases() {
      try {
        const data = await fraudService.getCases();
        if (data && data.cases) setCases(data.cases);
      } catch (e) {
        console.log('Using local fallback for fraud cases');
      }
    }
    loadCases();
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleDetect = async (e: React.FormEvent) => {
    e.preventDefault();
    setDetecting(true);
    setDetectionResult(null);

    const transactionData = {
      account_holder: accountName,
      amount: parseFloat(amount),
      channel,
      merchant,
      upi_id: channel === 'UPI' ? merchant : null,
      phone
    };

    try {
      const res = await fraudService.detectFraud({
        transaction_data: transactionData,
        context: { notes: contextInput }
      });
      if (res) {
        setDetectionResult(res);
      } else {
        // Fallback demo simulation
        setDetectionResult({
          risk_score: 82,
          confidence: 90,
          explanation: "Transaction flagged as suspicious. High SHAP values for velocity mismatch, device location variance, and unverified destination UPI ID.",
          feature_contributions: {
            "Time of Day Anomaly": 0.35,
            "UPI Target Reputation": 0.28,
            "Beneficiary Mismatch": 0.19,
            "Device Fingerprint": 0.18
          },
          recommended_action: "Initiate Outward UPI hold. Force biometric verification on customer device."
        });
      }
    } catch {
      setDetectionResult({
        risk_score: 82,
        confidence: 90,
        explanation: "Suspicious pattern matched.",
        feature_contributions: { "Velocity": 0.4, "UPI Destination": 0.3 },
        recommended_action: "Hold UPI transfer."
      });
    } finally {
      setDetecting(false);
    }
  };

  const filteredCases = cases.filter(c =>
    c.victim_name.toLowerCase().includes(search.toLowerCase()) ||
    c.type.toLowerCase().includes(search.toLowerCase()) ||
    c.case_number.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Fraud Cases</span>
            <h3 className="text-2xl font-bold text-white mt-1">{cases.length}</h3>
          </div>
          <div className="p-3 bg-red-500/10 text-red-400 rounded-xl">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Prevented Amount</span>
            <h3 className="text-2xl font-bold text-emerald-400 mt-1">₹6.4L</h3>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Detection Accuracy</span>
            <h3 className="text-2xl font-bold text-cyan-400 mt-1">99.7%</h3>
          </div>
          <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Avg Response Time</span>
            <h3 className="text-2xl font-bold text-purple-400 mt-1">1.8s</h3>
          </div>
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
            <FileText className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('active')}
          className={`px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'active' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Active Fraud Cases
        </button>
        <button
          onClick={() => setActiveTab('patterns')}
          className={`px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'patterns' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Fraud Signatures & Patterns
        </button>
        <button
          onClick={() => setActiveTab('run')}
          className={`px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'run' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          AI Fraud Analysis Engine
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'active' && (
        <div className="space-y-6">
          <div className="glass-card p-4 rounded-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search by victim name, fraud channel, case ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCases.map((c) => (
              <motion.div
                key={c.id}
                onClick={() => setSelectedCase(c)}
                className="glass-card p-5 rounded-2xl cursor-pointer hover:border-cyan-500/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-mono text-cyan-400">{c.case_number}</span>
                    <RiskBadge level={c.status === 'resolved' ? 'low' : c.risk_score > 80 ? 'critical' : 'high'} size="sm" />
                  </div>
                  <h3 className="text-sm font-bold text-white">{c.victim_name}</h3>
                  <p className="text-xs text-slate-400 mt-1">{c.type}</p>
                  
                  <div className="mt-4 flex items-center justify-between bg-slate-950/40 p-3 rounded-xl border border-slate-900">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-mono">Amount</span>
                      <span className="text-sm font-bold text-white">{formatCurrency(c.amount)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase font-mono">Channel</span>
                      <span className="text-xs text-slate-300 font-semibold">{c.channel}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800/80 pt-3 mt-4 flex items-center justify-between text-xs text-cyan-400 font-semibold">
                  <span>Risk Score: {c.risk_score}%</span>
                  <span className="flex items-center gap-1">Details <ChevronRight className="w-3.5 h-3.5" /></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'patterns' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-base font-bold text-white mb-4">Common Scam Modus Operandi</h3>
            <div className="space-y-4">
              {[
                { title: 'Digital Arrest Scam', risk: 'Critical', desc: 'Callers impersonate police/CBI, threaten victims with mock legal warrants, and coerce them into RTGS/NEFT transfers to staging accounts.' },
                { title: 'Fake IT Refund / Lottery', risk: 'High', desc: 'Victims receive messages containing short URLs to fake forms capturing credit cards and internet banking user IDs and OTPs.' },
                { title: 'Mule Account Clusters', risk: 'Critical', desc: 'Multiple newly created UPI profiles registered on the same mobile device forwarding incoming scam funds through layering chains.' },
                { title: 'Courier Package Scams', risk: 'High', desc: 'Fraudsters claim a package to the victim contains contraband. They demand customs clearance fees or bribes via UPI.' }
              ].map((p, idx) => (
                <div key={idx} className="p-3 bg-slate-900/50 border border-slate-800 rounded-xl">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white text-sm">{p.title}</span>
                    <span className={`text-[10px] font-bold ${p.risk === 'Critical' ? 'text-red-400' : 'text-amber-400'}`}>{p.risk}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-base font-bold text-white mb-4">Fraud Channel Distribution</h3>
            <div className="space-y-4">
              {[
                { name: 'UPI Gateway', percentage: 48, color: 'bg-cyan-500' },
                { name: 'IMPS/NEFT Transfers', percentage: 26, color: 'bg-blue-500' },
                { name: 'Credit/Debit Card Gateways', percentage: 16, color: 'bg-purple-500' },
                { name: 'Cash/ATM Withdrawals', percentage: 10, color: 'bg-emerald-500' }
              ].map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">{item.name}</span>
                    <span className="text-white font-bold">{item.percentage}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'run' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
            <h3 className="text-base font-bold text-white mb-6">Automated Transaction Anomaly Check</h3>
            <form onSubmit={handleDetect} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Account Holder Name</label>
                  <input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Amount (INR)</label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Payment Channel</label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="UPI">UPI</option>
                    <option value="NEFT">NEFT</option>
                    <option value="IMPS">IMPS</option>
                    <option value="Card">Card Gateway</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Destination UPI ID / Account</label>
                  <input
                    type="text"
                    value={merchant}
                    onChange={(e) => setMerchant(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Associated Telemetry Notes / Context</label>
                <textarea
                  value={contextInput}
                  onChange={(e) => setContextInput(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
                  placeholder="e.g. Unusual login from different IP address, customer was on phone during transfer request..."
                />
              </div>

              <button
                type="submit"
                disabled={detecting}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
              >
                {detecting ? 'Correlating signals...' : 'Run Correlation Check'}
              </button>
            </form>
          </div>

          {/* AI Result Card */}
          <div className="glass-card p-6 rounded-2xl flex flex-col justify-between">
            {detectionResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <h4 className="text-sm font-bold text-white text-center">Engine Risk Assessment</h4>
                <div className="flex justify-center">
                  <RiskMeter score={detectionResult.risk_score} size={130} />
                </div>

                <div>
                  <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Explainable Reasoning</h5>
                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-900">{detectionResult.explanation}</p>
                </div>

                {detectionResult.feature_contributions && (
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Feature Importance (SHAP)</h5>
                    <div className="space-y-2">
                      {Object.entries(detectionResult.feature_contributions).map(([f, val]: any) => (
                        <div key={f} className="text-xs">
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>{f}</span>
                            <span>{Math.round(val * 100)}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                            <div className="h-full bg-cyan-400" style={{ width: `${val * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {detectionResult.recommended_action && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs font-mono text-center">
                    RECOMMENDED: {detectionResult.recommended_action}
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <Activity className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
                <p className="text-xs">Waiting for transaction correlation trigger...</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Expanded Case Details Drawer */}
      <AnimatePresence>
        {selectedCase && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-slate-900 border-l border-slate-800 shadow-2xl p-6 z-50 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400">{selectedCase.case_number}</span>
                    <h2 className="text-lg font-bold text-white">{selectedCase.victim_name}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 bg-slate-950/60 p-4 rounded-xl border border-slate-900">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Scam Type</span>
                    <span className="text-xs text-white font-semibold">{selectedCase.type}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Channel</span>
                    <span className="text-xs text-white font-semibold">{selectedCase.channel}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Amount</span>
                    <span className="text-sm font-bold text-emerald-400">{formatCurrency(selectedCase.amount)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-mono">Phone Number</span>
                    <span className="text-xs text-white font-mono">{selectedCase.victim_phone || 'N/A'}</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">AI Explainability</h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-cyan-500/5 border border-cyan-500/10 p-3 rounded-xl">{selectedCase.ai_explanation}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Feature Importance Contributions</h4>
                    <div className="space-y-2">
                      {selectedCase.features.map((f, idx) => (
                        <div key={idx} className="text-xs">
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>{f.feature}</span>
                            <span className={f.direction === 'positive' ? 'text-red-400' : 'text-emerald-400'}>
                              {f.direction === 'positive' ? '+' : '-'}{Math.round(f.contribution * 100)}%
                            </span>
                          </div>
                          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                            <div className={`h-full ${f.direction === 'positive' ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${f.contribution * 100}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Scam Progression Timeline</h4>
                    <div className="border-l border-slate-800 pl-4 space-y-4">
                      {selectedCase.timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 bg-cyan-500 rounded-full" />
                          <span className="text-[10px] text-slate-500 font-mono block">
                            {new Date(item.timestamp).toLocaleTimeString()}
                          </span>
                          <span className="text-xs font-bold text-white block mt-0.5">{item.event}</span>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{item.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-6 mt-6">
                <button
                  onClick={() => setSelectedCase(null)}
                  className="w-full py-2.5 bg-slate-800 text-white rounded-xl font-semibold text-xs hover:bg-slate-700 transition-colors"
                >
                  Close Analysis
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
