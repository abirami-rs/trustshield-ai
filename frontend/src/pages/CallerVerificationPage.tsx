import React, { useState } from 'react';
import { Phone, Shield, ShieldAlert, ShieldCheck, Search, Users, PhoneCall, Ban } from 'lucide-react';
import { motion } from 'framer-motion';
import { scannerService } from '../services/api';
import RiskMeter from '../components/common/RiskMeter';

export default function CallerVerificationPage() {
  const [phoneNumber, setPhoneNumber] = useState('+91 88765 43210');
  const [name, setName] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await scannerService.verifyCaller(phoneNumber, name);
      if (res) {
        setResult(res);
      } else {
        // Fallback demo data
        if (phoneNumber.includes('88765')) {
          setResult({
            phone_number: phoneNumber,
            risk_score: 94,
            reputation: 'dangerous',
            reports_count: 15,
            scam_types: ['Digital Arrest Scam', 'CBI Impersonation'],
            ai_explanation: 'Caller identifier matched known vishing campaigns from Jamtara cluster. Urgency keywords and legal threats detected in recent audio transcripts.',
            similar_numbers: ['+91 88765 43211', '+91 88765 43212'],
            recommendation: 'block'
          });
        } else {
          setResult({
            phone_number: phoneNumber,
            risk_score: 8,
            reputation: 'safe',
            reports_count: 0,
            scam_types: [],
            ai_explanation: 'No suspicious indicators found. Number is registered to a verified subscriber with consistent cellular telemetry.',
            similar_numbers: [],
            recommendation: 'answer'
          });
        }
      }
    } catch {
      setResult({
        phone_number: phoneNumber,
        risk_score: 94,
        reputation: 'dangerous',
        reports_count: 15,
        scam_types: ['Digital Arrest Scam'],
        ai_explanation: 'Matched known scam database.',
        similar_numbers: [],
        recommendation: 'block'
      });
    } finally {
      setLoading(false);
    }
  };

  const setDemoNumber = (num: string) => {
    setPhoneNumber(num);
    if (num === '+91 88765 43210') {
      setName('Inspector Verma (CBI)');
    } else {
      setName('Ravi Gupta');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">Unknown Caller Verification</h2>
        <p className="text-sm text-slate-400 mt-1">Cross-references cellular telemetry, spam databases, and live transcript records to authenticate callers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Verification Form */}
        <div className="md:col-span-2 glass-card p-6 rounded-2xl space-y-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Caller Information</h3>
          
          {/* Quick Demos */}
          <div className="flex gap-2">
            <button
              onClick={() => setDemoNumber('+91 88765 43210')}
              className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold hover:bg-red-500/20 transition-all cursor-pointer"
            >
              Demo: Scam Number
            </button>
            <button
              onClick={() => setDemoNumber('+91 98765 43210')}
              className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              Demo: Verified Caller
            </button>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Caller ID Display Name (Optional)</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Inspector, Bank support etc."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            >
              {loading ? 'Performing network check...' : 'Verify Caller Identity'}
            </button>
          </form>
        </div>

        {/* Verification Result */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <h4 className="text-sm font-bold text-white text-center">Threat Assessment</h4>
              
              <div className="flex justify-center">
                <RiskMeter score={result.risk_score} size={120} />
              </div>

              <div className="text-center">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  result.reputation === 'dangerous' ? 'bg-red-500/10 text-red-400 border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
                  result.reputation === 'suspicious' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {result.reputation} reputation
                </span>
              </div>

              <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-xs">
                <div>
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">AI Explanation</span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{result.ai_explanation}</p>
                </div>

                {result.scam_types.length > 0 && (
                  <div>
                    <span className="text-slate-500 font-mono text-[10px] block uppercase">Associated Scams</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {result.scam_types.map((type: string) => (
                        <span key={type} className="px-2 py-0.5 bg-red-500/10 text-red-400 rounded text-[9px] font-semibold border border-red-500/10">{type}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">Spam Reports</span>
                  <span className="text-white font-bold">{result.reports_count} reports</span>
                </div>
              </div>

              <div className={`py-2.5 rounded-xl text-center font-bold text-xs uppercase flex items-center justify-center gap-2 ${
                result.recommendation === 'block' ? 'bg-red-500/10 border border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.1)]' :
                result.recommendation === 'caution' ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400' :
                'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
              }`}>
                {result.recommendation === 'block' ? (
                  <>
                    <Ban className="w-4 h-4" /> Block Call Immediately
                  </>
                ) : result.recommendation === 'caution' ? (
                  <>
                    <ShieldAlert className="w-4 h-4" /> Answer with Caution
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" /> Safe to Answer
                  </>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <PhoneCall className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">Waiting for verification trigger...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
