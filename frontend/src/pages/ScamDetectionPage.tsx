import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ShieldCheck, ArrowRight, Phone, Briefcase, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const scamList = [
  {
    id: 'digital_arrest',
    name: 'Digital Arrest Scam',
    icon: Phone,
    description: 'Fraudsters impersonate CBI, Police, or Customs officers over video calls, claiming illegal packages or crime links, keeping victims under "digital arrest" until they transfer large sums.',
    red_flags: [
      'Demands to keep the video call active for hours or days.',
      'Demands to keep the call secret from family members.',
      'Claims that you cannot contact lawyers or local police.'
    ],
    common_phrases: [
      'Your Aadhaar number is involved in money laundering.',
      'Do not disconnect this call or we will dispatch the local police.',
      'Transfer the funds to this verified Supreme Court account for verification.'
    ],
    works: [
      'Victim receives call from fake courier service claiming a package with drugs was found.',
      'Call is transferred to fake police/CBI officer via Skype/Teams.',
      'Threat of immediate arrest is made, forcing victim to sit in front of camera.',
      'Victim is coerced into transferring savings to a "government safe escrow account".'
    ],
    ai_capability: 'NLP risk scoring tracks authority words coupled with transfer urgency during voice calls, triggering transaction holds.',
    cases: 1247
  },
  {
    id: 'kyc_scam',
    name: 'KYC Expiry Scam',
    icon: ShieldCheck,
    description: 'Messages or calls threatening immediate block of bank accounts or SIM cards unless a quick KYC update is completed via a provided link.',
    red_flags: [
      'SMS comes from private numbers or non-bank sender tags.',
      'The link provided goes to a lookalike domain (e.g. hdfc-secure-update.com).',
      'Asks for full net banking passwords and OTPs.'
    ],
    common_phrases: [
      'Your bank account will be blocked by tonight.',
      'Click here to complete your KYC updates instantly.',
      'Please verify the OTP to update your bank profile.'
    ],
    works: [
      'Victim receives an urgent SMS about KYC expiry.',
      'Clicks link and lands on fake net banking login portal.',
      'Enters credentials, then enters OTP intercepted by the hacker.',
      'Attacker logs in on their own device and drains funds.'
    ],
    ai_capability: 'URL analysis matches lookalike domains and domain age, while SMS ledger checks verify whether there are actual bank alerts.',
    cases: 3412
  },
  {
    id: 'friend_asking_money',
    name: 'Friend / Family Impersonation',
    icon: Users,
    description: 'Scammers hijack WhatsApp accounts or create profiles using photos of relatives, claiming a sudden medical or financial emergency to ask for immediate UPI transfers.',
    red_flags: [
      'The relative requests money to a third-party UPI ID or bank account.',
      'Urgency is extremely high (e.g. "accident, hospital bill").',
      'Refuses to accept voice calls or pick up the phone.'
    ],
    common_phrases: [
      'I am in the hospital, need to pay this bill immediately.',
      'Can you send ₹25,000 to my friend\'s UPI? I will pay you back by evening.',
      'My phone is broken, only WhatsApp is working.'
    ],
    works: [
      'Scammer hacks a WhatsApp account or copies a profile picture.',
      'Contacts contacts claiming an urgent crisis.',
      'Asks for small-to-medium transfers (₹10,000 - ₹50,000) for instant response.',
      'Victim transfers funds without speaking directly to the person.'
    ],
    ai_capability: 'TrustShield scans UPI ID reputation registries and cross-references recipient profile changes to warn users.',
    cases: 876
  },
  {
    id: 'investment_scam',
    name: 'Investment / Crypto Scam',
    icon: Briefcase,
    description: 'WhatsApp/Telegram groups promising astronomical returns (e.g. 10% daily) via secret crypto or stock advisory channels.',
    red_flags: [
      'Guaranteed profits with zero risk.',
      'Initial investments show artificial profits on a fake dashboard.',
      'Demands payment of "taxes" or "withdrawal fees" to get your money back.'
    ],
    common_phrases: [
      'VIP stock recommendations with 300% returns.',
      'Transfer funds to our corporate account to activate your trading profile.',
      'You must pay 18% GST to release your profits.'
    ],
    works: [
      'Victim is added to a financial advice group.',
      'Other group members (shills) post screenshots of huge profits.',
      'Victim deposits a small amount, gets ₹5,000 profit back (lure).',
      'Victim deposits life savings; account gets frozen and group admin blocks them.'
    ],
    ai_capability: 'Velocity mapping and mule account tracing blocks transfers to flagged investment pools.',
    cases: 1982
  }
];

export default function ScamDetectionPage() {
  const [selectedScam, setSelectedScam] = useState<typeof scamList[0] | null>(null);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">Scam Detection Hub</h2>
        <p className="text-sm text-slate-400 mt-1">Explore common social engineering techniques used by financial fraud rings and see how TrustShield AI targets them.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scam Grid */}
        <div className="grid grid-cols-1 gap-4">
          {scamList.map((scam) => {
            const IconComponent = scam.icon;
            return (
              <motion.div
                key={scam.id}
                onClick={() => setSelectedScam(scam)}
                className={`glass-card p-5 rounded-2xl cursor-pointer hover:border-cyan-500/30 transition-all flex items-start gap-4 ${
                  selectedScam?.id === scam.id ? 'border-cyan-500/50 bg-slate-900/80 shadow-[0_0_15px_rgba(6,182,212,0.1)]' : ''
                }`}
              >
                <div className="p-3 bg-slate-800 rounded-xl text-cyan-400 flex-shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{scam.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{scam.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-[10px] text-slate-500 font-semibold font-mono">
                    <span>REPORTED: {scam.cases} CASES</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Details */}
        <div className="glass-card p-6 rounded-2xl min-h-[400px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {selectedScam ? (
              <motion.div
                key={selectedScam.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedScam.name}</h3>
                    <span className="text-[10px] text-cyan-400 font-mono font-bold uppercase tracking-wider">AI Prevention Active</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">How the scam works</h4>
                  <ol className="list-decimal pl-5 text-xs text-slate-300 space-y-2">
                    {selectedScam.works.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">{step}</li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Red Flags to Watch</h4>
                  <ul className="list-disc pl-5 text-xs text-red-400 space-y-1.5">
                    {selectedScam.red_flags.map((flag, idx) => (
                      <li key={idx} className="leading-relaxed">{flag}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
                  <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">TrustShield AI Block Vector</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{selectedScam.ai_capability}</p>
                </div>

                <button
                  onClick={() => navigate('/simulator')}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl text-xs hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Launch Simulator Scenario <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <AlertTriangle className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
                <p className="text-xs">Select a scam type from the list to view its signature details.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
