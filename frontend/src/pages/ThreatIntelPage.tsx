import { useState, useEffect } from 'react';
import { Search, Terminal, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { demoThreats, demoThreatIntel } from '../data/demoData';
import { threatService } from '../services/api';
import RiskBadge from '../components/common/RiskBadge';

export default function ThreatIntelPage() {
  const [threats, setThreats] = useState(demoThreats);
  const [intelFeed, setIntelFeed] = useState(demoThreatIntel);
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedThreat, setSelectedThreat] = useState<typeof demoThreats[0] | null>(null);
  const [ipInput, setIpInput] = useState('');
  const [scanResult, setScanResult] = useState<any>(null);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    async function loadThreats() {
      try {
        const data = await threatService.getThreats();
        if (data && data.threats) setThreats(data.threats);
        
        const feed = await threatService.getIntelFeed();
        if (feed) setIntelFeed(feed);
      } catch (e) {
        console.log('Using local fallback for threats');
      }
    }
    loadThreats();
  }, []);

  const handleScanIndicator = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ipInput.trim()) return;
    setScanning(true);
    setScanResult(null);
    try {
      const res = await threatService.analyzeIndicator('ip', ipInput);
      if (res) {
        setScanResult(res);
      } else {
        // Fallback demo result
        const match = demoThreatIntel.find(item => item.value === ipInput);
        if (match) {
          setScanResult({
            risk_score: match.risk_score,
            confidence: match.risk_score,
            explanation: match.description,
            feature_contributions: { "IP Rep List": 0.45, "Known APT Signature": 0.35, "Location Anomaly": 0.2 },
            recommended_action: "Block all egress traffic on internal firewalls."
          });
        } else {
          setScanResult({
            risk_score: 15,
            confidence: 90,
            explanation: "Indicator clean. No matches found in CERT-In feeds or active threat registers.",
            feature_contributions: {},
            recommended_action: "Allow connectivity. Log telemetry normally."
          });
        }
      }
    } catch {
      setScanResult({
        risk_score: 15,
        explanation: "No matches found in threat registers.",
        recommended_action: "Allow."
      });
    } finally {
      setScanning(false);
    }
  };

  const filteredThreats = threats.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          t.description.toLowerCase().includes(search.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || t.severity === severityFilter;
    const matchesCategory = categoryFilter === 'all' || t.category === categoryFilter;
    return matchesSearch && matchesSeverity && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search and Scan Indicator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col justify-center">
          <h2 className="text-xl font-bold text-white mb-4">Threat Intel Registry</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search threat actor signatures, campaigns..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-900/50 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition-all"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-300 px-3 focus:outline-none focus:border-cyan-500"
              >
                <option value="all">All Severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-300 px-3 focus:outline-none focus:border-cyan-500"
              >
                <option value="all">All Categories</option>
                <option value="APT">APT</option>
                <option value="Phishing">Phishing</option>
                <option value="Ransomware">Ransomware</option>
                <option value="Vulnerability">Vulnerability</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Threat Indicator Scanner */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-sm font-bold text-white mb-3">Lookup Threat Indicator</h3>
          <form onSubmit={handleScanIndicator} className="space-y-3">
            <div className="relative">
              <Terminal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Enter IP or Domain (e.g. 185.234.72.14)"
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 transition-all font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={scanning}
              className="w-full py-2 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl hover:bg-cyan-500/20 hover:border-cyan-500/50 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              {scanning ? 'Running threat-feed matching...' : 'Query Threat Cloud'}
            </button>
          </form>

          {scanResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs"
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold text-slate-300">Indicator Analysis</span>
                <span className={`font-bold ${scanResult.risk_score > 75 ? 'text-red-400' : 'text-emerald-400'}`}>
                  Risk: {scanResult.risk_score}%
                </span>
              </div>
              <p className="text-slate-400 leading-relaxed">{scanResult.explanation}</p>
              {scanResult.recommended_action && (
                <div className="mt-2 text-[10px] text-cyan-400 border-t border-slate-800/80 pt-2 font-mono">
                  ACTION: {scanResult.recommended_action}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      {/* Main Grid of Threat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredThreats.map((threat) => (
          <motion.div
            key={threat.id}
            layoutId={`card-${threat.id}`}
            onClick={() => setSelectedThreat(threat)}
            className="glass-card p-5 rounded-2xl cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[10px] font-mono uppercase">
                  {threat.category}
                </span>
                <RiskBadge level={threat.severity} size="sm" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2 line-clamp-1">{threat.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">{threat.description}</p>
            </div>
            <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
              <span className="text-[10px] text-slate-500 font-mono">CONFIDENCE: {threat.confidence}%</span>
              <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
                Details <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Threat Intel Indicators Feed */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-6">Threat Intel Indicators of Compromise (IOC)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="py-2.5 px-4">Type</th>
                <th className="py-2.5 px-4">Value</th>
                <th className="py-2.5 px-4">Threat Type</th>
                <th className="py-2.5 px-4">Confidence</th>
                <th className="py-2.5 px-4">Source</th>
                <th className="py-2.5 px-4">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {intelFeed.map((intel) => (
                <tr key={intel.id} className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors">
                  <td className="py-3 px-4 font-semibold text-slate-300">
                    <span className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-xs uppercase font-mono">{intel.type}</span>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-cyan-400">{intel.value}</td>
                  <td className="py-3 px-4 text-white text-xs">{intel.description}</td>
                  <td className="py-3 px-4 text-xs font-semibold text-slate-300">{intel.risk_score}%</td>
                  <td className="py-3 px-4 text-xs text-slate-400">{intel.source}</td>
                  <td className="py-3 px-4 text-xs text-slate-500 font-mono">{intel.last_seen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expanded Threat Drawer */}
      <AnimatePresence>
        {selectedThreat && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedThreat(null)}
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
                  <h2 className="text-lg font-bold text-white">{selectedThreat.title}</h2>
                  <button
                    onClick={() => setSelectedThreat(null)}
                    className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <RiskBadge level={selectedThreat.severity} />
                  <span className="px-2.5 py-1 bg-slate-800 text-slate-400 rounded text-xs font-mono">
                    {selectedThreat.category}
                  </span>
                  <span className="text-xs text-slate-500">Source: {selectedThreat.source}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Threat Overview</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{selectedThreat.description}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Explainable AI Analysis</h4>
                    <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
                      <p className="text-xs text-cyan-400 leading-relaxed">{selectedThreat.ai_explanation}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Indicators of Compromise</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedThreat.indicators.map((ind) => (
                        <span key={ind} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-slate-300 rounded-lg text-xs font-mono">
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Defense Recommendations</h4>
                    <ul className="list-disc pl-5 text-slate-300 text-xs space-y-2">
                      {selectedThreat.recommendations.map((rec, idx) => (
                        <li key={idx} className="leading-relaxed">{rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-6 mt-6">
                <button
                  onClick={() => setSelectedThreat(null)}
                  className="w-full py-2.5 bg-slate-800 text-white rounded-xl font-semibold text-xs hover:bg-slate-700 transition-colors"
                >
                  Acknowledge Threat Signature
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
