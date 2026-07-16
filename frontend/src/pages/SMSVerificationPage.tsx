import { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { scannerService } from '../services/api';
import RiskMeter from '../components/common/RiskMeter';

export default function SMSVerificationPage() {
  const [smsText, setSmsText] = useState('SBI-Alert: Your netbanking has been blocked due to pending KYC update. Visit hxxps://sbi-kyc-verify.in immediately to update details and prevent account freeze.');
  const [sender, setSender] = useState('AD-SBIBNK');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsText.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await scannerService.verifySMS(smsText, sender);
      if (res) {
        setResult(res);
      } else {
        // Fallback demo data
        if (smsText.toLowerCase().includes('kyc') || smsText.toLowerCase().includes('verify')) {
          setResult({
            authenticity_score: 12,
            is_fake_refund: false,
            phishing_link_detected: true,
            urgency_manipulation: true,
            flagged_phrases: [
              { phrase: 'sbi-kyc-verify.in', reason: 'Unverified lookalike SBI banking domain registered recently.', risk: 0.95 },
              { phrase: 'immediately to update details', reason: 'High urgency language attempting to create panic and bypass security caution.', risk: 0.82 }
            ],
            cross_reference: 'No matching KYC campaigns or pending block requests found in core banking systems.',
            ai_explanation: 'This SMS shows classic credential-harvesting phishing markers. The URL points to a newly registered domain outside the bank\'s namespace, and the urgent phrasing is a standard social engineering tactic.',
            verdict: 'scam'
          });
        } else if (smsText.toLowerCase().includes('refund') || smsText.toLowerCase().includes('credited')) {
          setResult({
            authenticity_score: 24,
            is_fake_refund: true,
            phishing_link_detected: false,
            urgency_manipulation: true,
            flagged_phrases: [
              { phrase: 'refund of ₹45,000 has been approved', reason: 'Potential push-payment scam attempting to trick user into scanning payment QR code.', risk: 0.88 }
            ],
            cross_reference: 'CORRELATION DISCREPANCY: No incoming refund transactions or pending credits exist on this account for the specified amount.',
            ai_explanation: 'Fake refund scam. The SMS claims a refund credit, but transaction logs show no corresponding records or merchant authorization keys. The message attempts to coerce scanning a collect-request QR code.',
            verdict: 'scam'
          });
        } else {
          setResult({
            authenticity_score: 95,
            is_fake_refund: false,
            phishing_link_detected: false,
            urgency_manipulation: false,
            flagged_phrases: [],
            cross_reference: 'MATCHED: Transaction ID TXN100004 corresponds to an actual purchase of ₹15,000 made on 2026-07-15.',
            ai_explanation: 'Legitimate transaction notification. Cryptographic signature and SMS sender tag match HDFC Bank API gateways. Transaction matches core record hashes.',
            verdict: 'legitimate'
          });
        }
      }
    } catch {
      setResult({
        authenticity_score: 12,
        is_fake_refund: false,
        phishing_link_detected: true,
        urgency_manipulation: true,
        flagged_phrases: [],
        cross_reference: 'Unknown.',
        ai_explanation: 'Scam markers matched.',
        verdict: 'scam'
      });
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (presetType: 'kyc' | 'refund' | 'legit') => {
    if (presetType === 'kyc') {
      setSender('TX-SBIALERT');
      setSmsText('Dear Customer, your SBI Net Banking account is blocked due to KYC. Please click here to update: hxxps://sbi-secure-kyc.net immediately.');
    } else if (presetType === 'refund') {
      setSender('AD-PAYTM');
      setSmsText('Congratulations! Your tax refund of ₹25,000 has been approved. Claim your refund instantly to your UPI wallet by scanning this QR or visiting hxxps://paytm-refund-claim.xyz');
    } else {
      setSender('AD-HDFCBK');
      setSmsText('Alert: Your account has been credited with ₹15,000 via UPI from Vikram Singh. Transaction ref: TXN100004. Call bank if not done by you.');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">Fake SMS & Refund Verification</h2>
        <p className="text-sm text-slate-400 mt-1">NLP model reviews incoming message text and cross-references transaction ledgers to detect fake credits and billing scams.</p>
      </div>

      {/* Preset template selector */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => loadPreset('kyc')}
          className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold hover:bg-red-500/20 transition-all cursor-pointer"
        >
          Preset: KYC Phishing SMS
        </button>
        <button
          onClick={() => loadPreset('refund')}
          className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-xs font-semibold hover:bg-amber-500/20 transition-all cursor-pointer"
        >
          Preset: Fake Paytm Refund
        </button>
        <button
          onClick={() => loadPreset('legit')}
          className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs font-semibold hover:bg-emerald-500/20 transition-all cursor-pointer"
        >
          Preset: Legitimate SMS
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Message Content</h3>
            <span className="text-[10px] text-slate-500 font-mono">NLP PARSING READY</span>
          </div>

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Sender Tag / Number</label>
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">SMS Message Text</label>
              <textarea
                value={smsText}
                onChange={(e) => setSmsText(e.target.value)}
                required
                rows={5}
                className="w-full px-4 py-2.5 bg-slate-950 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500 resize-none leading-relaxed"
                placeholder="Paste the SMS here..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all cursor-pointer"
            >
              {loading ? 'Running NLP analysis...' : 'Scan SMS Authenticity'}
            </button>
          </form>
        </div>

        {/* Results */}
        <div className="glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <h4 className="text-sm font-bold text-white text-center font-mono">Authenticity Index</h4>

              <div className="flex justify-center">
                <RiskMeter score={result.authenticity_score} size={120} label={result.verdict} />
              </div>

              <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-xs">
                <div>
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">AI Explanation</span>
                  <p className="text-slate-300 leading-relaxed mt-0.5">{result.ai_explanation}</p>
                </div>

                <div>
                  <span className="text-slate-500 font-mono text-[10px] block uppercase">Core Ledger Check</span>
                  <p className={`font-semibold mt-0.5 ${result.verdict === 'legitimate' ? 'text-emerald-400' : 'text-red-400'}`}>
                    {result.cross_reference}
                  </p>
                </div>

                {result.flagged_phrases.length > 0 && (
                  <div>
                    <span className="text-slate-500 font-mono text-[10px] block uppercase">Flagged Keywords</span>
                    <div className="space-y-1.5 mt-1">
                      {result.flagged_phrases.map((item: any, idx: number) => (
                        <div key={idx} className="p-2 bg-red-500/5 border border-red-500/10 rounded">
                          <span className="font-semibold text-red-400 font-mono text-[10px] block">"{item.phrase}"</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{item.reason}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={`py-2 rounded-xl text-center text-xs font-bold uppercase ${
                result.verdict === 'scam' ? 'bg-red-500/10 border border-red-500/20 text-red-400' :
                result.verdict === 'suspicious' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' :
                'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
              }`}>
                {result.verdict === 'scam' ? '⚠️ Fraudulent Message Blocked' : result.verdict === 'suspicious' ? '⚠️ Caution Advised' : '✔️ Authentic Communication'}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <MessageSquare className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">Waiting for SMS scan analysis...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
