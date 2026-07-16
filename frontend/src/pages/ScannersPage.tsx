import { useState } from 'react';
import { QrCode, Globe, Search, AlertOctagon } from 'lucide-react';
import { motion } from 'framer-motion';
import { scannerService } from '../services/api';
import RiskMeter from '../components/common/RiskMeter';

export default function ScannersPage() {
  const [activeTab, setActiveTab] = useState<'qr' | 'url' | 'upi'>('qr');
  const [qrInput, setQrInput] = useState('upi://pay?pa=scammer@ybl&am=50000&pn=CBI%20Officer');
  const [urlInput, setUrlInput] = useState('https://sbi-secure-update.com');
  const [upiInput, setUpiInput] = useState('scammer@ybl');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      let res;
      if (activeTab === 'qr') {
        res = await scannerService.scanQR(qrInput);
      } else if (activeTab === 'url') {
        res = await scannerService.scanURL(urlInput);
      } else {
        res = await scannerService.scanUPI(upiInput);
      }

      if (res) {
        setResult(res);
      } else {
        // Fallback demo data
        if (activeTab === 'qr') {
          setResult({
            risk_score: 95,
            is_malicious: true,
            threats_found: ['Malicious UPI Destination', 'High Velocity Anomaly'],
            details: { pa: 'scammer@ybl', am: '50000', merchant: 'CBI Escrow Account' },
            ai_analysis: 'This QR code contains a UPI payment request directing to a known fraud mule account flagged in multiple CBI impersonation cases.'
          });
        } else if (activeTab === 'url') {
          setResult({
            risk_score: 92,
            is_malicious: true,
            threats_found: ['Phishing Domain Match', 'Recently Registered (2 days)', 'No Verified SSL Organization'],
            details: { domain: 'sbi-secure-update.com', registrar: 'NameCheap', host_ip: '185.99.12.3' },
            ai_analysis: 'Typosquatting phishing domain mimicking SBI (State Bank of India). Domain matches recent spam SMS distribution templates.'
          });
        } else {
          setResult({
            risk_score: 88,
            is_malicious: true,
            threats_found: ['Flagged UPI Recipient', 'Jamtara Cluster Link'],
            details: { upi_id: 'scammer@ybl', reported_count: 23, status: 'flagged' },
            ai_analysis: 'UPI ID has 23 reports in the last 48 hours for peer-to-peer refund scams. Recommended action: Auto-block transaction.'
          });
        }
      }
    } catch {
      setResult({ risk_score: 90, is_malicious: true, threats_found: ['Scam Signature'], details: {}, ai_analysis: 'Scam.' });
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (type: 'qr' | 'url' | 'upi', val: string) => {
    if (type === 'qr') setQrInput(val);
    if (type === 'url') setUrlInput(val);
    if (type === 'upi') setUpiInput(val);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">TrustShield Multi-Scanner</h2>
        <p className="text-sm text-slate-400 mt-1">Verify payment QR payloads, inspect link Safety/TLD histories, and check UPI beneficiary reputations.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => { setActiveTab('qr'); setResult(null); }}
          className={`flex items-center gap-2 px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'qr' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <QrCode className="w-4 h-4" /> QR Scanner
        </button>
        <button
          onClick={() => { setActiveTab('url'); setResult(null); }}
          className={`flex items-center gap-2 px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'url' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Globe className="w-4 h-4" /> URL Scanner
        </button>
        <button
          onClick={() => { setActiveTab('upi'); setResult(null); }}
          className={`flex items-center gap-2 px-6 py-3 font-semibold text-xs uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
            activeTab === 'upi' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Search className="w-4 h-4" /> UPI Reputation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Input panel */}
        <div className="md:col-span-2 glass-card p-6 rounded-2xl space-y-4">
          {activeTab === 'qr' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Decode QR Code Data</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => loadPreset('qr', 'upi://pay?pa=scammer@ybl&am=50000&pn=CBI%20Officer')}
                  className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded text-[10px] font-semibold"
                >
                  Preset: CBI Scam QR
                </button>
                <button
                  onClick={() => loadPreset('qr', 'upi://pay?pa=electricity-bills@sbi&am=1200')}
                  className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-semibold"
                >
                  Preset: Safe QR
                </button>
              </div>
              <form onSubmit={handleScan} className="space-y-4">
                <textarea
                  value={qrInput}
                  onChange={(e) => setQrInput(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono resize-none leading-relaxed"
                  placeholder="Paste QR payload..."
                />
                <button type="submit" disabled={loading} className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs cursor-pointer">
                  {loading ? 'Decoding QR...' : 'Inspect QR Payload'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Inspect URL Safety</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => loadPreset('url', 'https://sbi-secure-update.com')}
                  className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded text-[10px] font-semibold"
                >
                  Preset: Fake SBI
                </button>
                <button
                  onClick={() => loadPreset('url', 'https://onlinesbi.sbi')}
                  className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-semibold"
                >
                  Preset: Real SBI
                </button>
              </div>
              <form onSubmit={handleScan} className="space-y-4">
                <input
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  placeholder="https://..."
                />
                <button type="submit" disabled={loading} className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs cursor-pointer">
                  {loading ? 'Scanning URL domain...' : 'Inspect Domain reputation'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'upi' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">UPI Beneficiary Status Check</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => loadPreset('upi', 'scammer@ybl')}
                  className="px-2.5 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded text-[10px] font-semibold"
                >
                  Preset: Flagged UPI
                </button>
                <button
                  onClick={() => loadPreset('upi', 'reliance@hdfc')}
                  className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[10px] font-semibold"
                >
                  Preset: Verified UPI
                </button>
              </div>
              <form onSubmit={handleScan} className="space-y-4">
                <input
                  type="text"
                  value={upiInput}
                  onChange={(e) => setUpiInput(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  placeholder="e.g. upi_id@bank"
                />
                <button type="submit" disabled={loading} className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs cursor-pointer">
                  {loading ? 'Checking reputation registry...' : 'Verify UPI ID'}
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Results panel */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <h4 className="text-sm font-bold text-white text-center font-mono">Scan Results</h4>

              <div className="flex justify-center">
                <RiskMeter score={result.risk_score} size={120} label={result.is_malicious ? 'Malicious' : 'Safe'} />
              </div>

              <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-xs">
                <div>
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">AI Analysis</span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{result.ai_analysis}</p>
                </div>

                {result.threats_found && result.threats_found.length > 0 && (
                  <div>
                    <span className="text-slate-500 font-mono text-[10px] block uppercase">Threat Flags</span>
                    <div className="space-y-1 mt-1">
                      {result.threats_found.map((th: string) => (
                        <div key={th} className="flex items-center gap-1.5 text-red-400">
                          <AlertOctagon className="w-3.5 h-3.5" />
                          <span>{th}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={`py-2 rounded-xl text-center text-xs font-bold uppercase ${
                result.is_malicious ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              }`}>
                {result.is_malicious ? '❌ Flagged: Transaction Blocked' : '✔️ Safe: Verified Certificate'}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <QrCode className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">Waiting for scanner query...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
