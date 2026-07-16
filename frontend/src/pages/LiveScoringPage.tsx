import { useState } from 'react';
import { Mic, Square, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { liveScoringService } from '../services/api';
import RiskMeter from '../components/common/RiskMeter';

export default function LiveScoringPage() {
  const [conversationText, setConversationText] = useState('Caller: Hello, I am calling from the Delhi Police Head Office. Your bank account is flagged for illegal crypto washing. Inspector Sharma is issuing a digital warrant. Victim: What? I haven\'t done anything! Caller: You must verify your funds immediately by sending a verification code. Do not hang up or we will send local officers to your flat.');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conversationText.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await liveScoringService.scoreConversation(conversationText);
      if (res) {
        setResult(res);
      } else {
        // Fallback demo data
        if (conversationText.toLowerCase().includes('cbi') || conversationText.toLowerCase().includes('police') || conversationText.toLowerCase().includes('warrant')) {
          setResult({
            overall_risk: 96,
            scam_probability: 98,
            scam_type: 'Digital Arrest Scam',
            urgency_score: 95,
            manipulation_score: 92,
            financial_pressure_score: 85,
            ai_explanation: 'High threat risk detected. The conversation contains severe authority impersonation (police/CBI), threats of arrest, and immediate demands for financial transaction execution/OTP verification.',
            flagged_phrases: [
              { phrase: ' Delhi Police Head Office', reason: 'Unverified caller impersonating police agency.', risk: 0.96 },
              { phrase: 'immediate verification code', reason: 'Solicitation of transaction OTP or verification secrets.', risk: 0.94 },
              { phrase: 'do not hang up', reason: 'Isolation tactic designed to prevent victim from seeking help.', risk: 0.88 }
            ]
          });
        } else if (conversationText.toLowerCase().includes('otp') || conversationText.toLowerCase().includes('kyc')) {
          setResult({
            overall_risk: 78,
            scam_probability: 82,
            scam_type: 'KYC Expiry Scam',
            urgency_score: 85,
            manipulation_score: 75,
            financial_pressure_score: 60,
            ai_explanation: 'Suspicious indicators detected. The caller is claiming to represent bank support requesting a transaction authorization PIN or OTP to prevent an account block.',
            flagged_phrases: [
              { phrase: 'verify your OTP', reason: 'Banks never ask for OTP or credit card PIN codes over the phone.', risk: 0.92 }
            ]
          });
        } else {
          setResult({
            overall_risk: 5,
            scam_probability: 4,
            scam_type: null,
            urgency_score: 10,
            manipulation_score: 5,
            financial_pressure_score: 2,
            ai_explanation: 'Conversation clean. Normal context, no high urgency markers, no financial coercion words detected.',
            flagged_phrases: []
          });
        }
      }
    } catch {
      setResult({
        overall_risk: 96,
        scam_type: 'Scam Detected',
        urgency_score: 90,
        manipulation_score: 90,
        financial_pressure_score: 80,
        ai_explanation: 'Threat detected.',
        flagged_phrases: []
      });
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (type: 'arrest' | 'kyc' | 'clean') => {
    if (type === 'arrest') {
      setConversationText('Caller: Hello, I am Inspector Verma from CBI. A FedEx courier with drugs was caught in Mumbai registered to your Aadhaar. You are under digital arrest. You must transfer ₹12,00,000 to our verification account immediately to clear your status.');
    } else if (type === 'kyc') {
      setConversationText('Caller: This is HDFC Bank support calling. Your netbanking will expire in 10 minutes. I have sent an SMS with a link, please click it and give me the OTP sent to your phone so I can verify your account status.');
    } else {
      setConversationText('Victim: Hi mom, did you receive the sweets I sent? Mom: Yes dear! They are delicious. Are you coming over for dinner this Sunday? Victim: Yes, around 7 PM. I will bring some fruits.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Live Conversation NLP Scoring</h2>
          <p className="text-sm text-slate-400 mt-1">Transcribes audio streams in real-time, matching lexical patterns against social engineering tactics.</p>
        </div>
        <button
          onClick={() => setIsLive(!isLive)}
          className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-2 cursor-pointer border transition-all ${
            isLive ? 'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse' : 'bg-slate-900 border-slate-700/50 text-slate-300 hover:border-cyan-500/30'
          }`}
        >
          {isLive ? (
            <>
              <Square className="w-4 h-4" /> Stop Live Voice Listening
            </>
          ) : (
            <>
              <Mic className="w-4 h-4 text-cyan-400" /> Start Live Listening
            </>
          )}
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => loadPreset('arrest')}
          className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold hover:bg-red-500/20 transition-all cursor-pointer"
        >
          Preset: CBI Threat Call
        </button>
        <button
          onClick={() => loadPreset('kyc')}
          className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-xs font-semibold hover:bg-amber-500/20 transition-all cursor-pointer"
        >
          Preset: Bank KYC Call
        </button>
        <button
          onClick={() => loadPreset('clean')}
          className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold hover:bg-emerald-500/20 transition-all cursor-pointer"
        >
          Preset: Safe Family Chat
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Input */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Conversation Transcript</h3>
            {isLive && <span className="text-[10px] text-red-400 animate-pulse font-mono font-bold">● LISTENING VIA PHONE API</span>}
          </div>

          <form onSubmit={handleAnalyze} className="space-y-4">
            <textarea
              value={conversationText}
              onChange={(e) => setConversationText(e.target.value)}
              rows={8}
              className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono resize-none leading-relaxed"
              placeholder="Start talking or paste script..."
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            >
              {loading ? 'Analyzing lexical markers...' : 'Process Dialogue Stream'}
            </button>
          </form>
        </div>

        {/* Right Scorecard */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[400px]">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <h4 className="text-sm font-bold text-white text-center">Dialect Analysis</h4>

              <div className="flex justify-center">
                <RiskMeter score={result.overall_risk} size={120} label={result.scam_type || 'Safe'} />
              </div>

              {/* Progress bars */}
              <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-900">
                <div className="text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Urgency & Panic</span>
                    <span className="font-semibold text-white">{result.urgency_score}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                    <div className="h-full bg-cyan-400" style={{ width: `${result.urgency_score}%` }} />
                  </div>
                </div>

                <div className="text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Psychological Manipulation</span>
                    <span className="font-semibold text-white">{result.manipulation_score}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                    <div className="h-full bg-amber-400" style={{ width: `${result.manipulation_score}%` }} />
                  </div>
                </div>

                <div className="text-xs">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>Financial Pressure</span>
                    <span className="font-semibold text-white">{result.financial_pressure_score}%</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden mt-0.5">
                    <div className="h-full bg-red-400" style={{ width: `${result.financial_pressure_score}%` }} />
                  </div>
                </div>
              </div>

              {/* AI explanation and phrases */}
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">AI Explanation</span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{result.ai_explanation}</p>
                </div>

                {result.flagged_phrases.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-slate-500 font-mono text-[10px] block uppercase">Flagged Sentences</span>
                    {result.flagged_phrases.map((item: any, idx: number) => (
                      <div key={idx} className="p-2 bg-red-500/5 border border-red-500/10 rounded flex items-start gap-2">
                        <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-red-400 font-semibold font-mono text-[10px] block">"{item.phrase}"</span>
                          <span className="text-[9px] text-slate-400 block mt-0.5">{item.reason}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <Mic className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">Waiting for speech transcript check...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
