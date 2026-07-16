import { useState, useEffect } from 'react';
import { Atom } from 'lucide-react';
import { demoQuantumMetrics } from '../data/demoData';
import { quantumService } from '../services/api';

export default function QuantumRiskPage() {
  const [metrics, setMetrics] = useState(demoQuantumMetrics);

  useEffect(() => {
    async function loadQuantum() {
      try {
        const data = await quantumService.getVulnerabilities();
        if (data) setMetrics(data);
      } catch (e) {
        console.log('Using local fallback for quantum metrics');
      }
    }
    loadQuantum();
  }, []);

  const getStatusColor = (status: string) => {
    if (status === 'completed') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (status === 'in_progress') return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    if (status === 'planning') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-red-400 bg-red-500/10 border-red-500/20';
  };

  const getRiskColor = (level: string) => {
    if (level === 'critical') return 'text-red-400';
    if (level === 'high') return 'text-orange-400';
    if (level === 'medium') return 'text-amber-400';
    return 'text-emerald-400';
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-purple-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Quantum Cryptographic Risk Monitor</h2>
          <p className="text-sm text-slate-400 mt-1">Tracks Shor's and Grover's algorithm threats against banking database encryptions and network gateways.</p>
        </div>
        <div className="bg-purple-500/10 border border-purple-500/30 px-4 py-2 rounded-xl text-purple-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
          <Atom className="w-4 h-4 animate-spin-slow" />
          <span>Post-Quantum Migration Active</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Vulnerable Systems</span>
          <h3 className="text-2xl font-bold text-red-400 mt-1">11 / 15</h3>
        </div>
        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Migration Progress</span>
          <h3 className="text-2xl font-bold text-cyan-400 mt-1">38%</h3>
        </div>
        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Estimated Y2Q Date</span>
          <h3 className="text-2xl font-bold text-amber-400 mt-1">2029 - 2030</h3>
        </div>
        <div className="glass-card p-5 rounded-2xl">
          <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">PQC Core Target</span>
          <h3 className="text-2xl font-bold text-purple-400 mt-1">ML-KEM-1024</h3>
        </div>
      </div>

      {/* Row 2: Vulnerable System Matrix */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-white mb-6">Banking System Cryptographic Audit</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                <th className="py-2.5 px-4">System Name</th>
                <th className="py-2.5 px-4">Active Algorithm</th>
                <th className="py-2.5 px-4">Key Size</th>
                <th className="py-2.5 px-4">Migration Status</th>
                <th className="py-2.5 px-4">Vulnerability Score</th>
                <th className="py-2.5 px-4">Quantum Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((item) => (
                <tr key={item.id} className="border-b border-slate-800/50 hover:bg-slate-900/30 transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">{item.system_name}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-300">{item.algorithm}</td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-400">{item.key_size} bit</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold border ${getStatusColor(item.migration_status)}`}>
                      {item.migration_status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.vulnerability_score > 75 ? 'bg-red-500' : 'bg-emerald-500'}`}
                          style={{ width: `${item.vulnerability_score}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-300">{item.vulnerability_score}%</span>
                    </div>
                  </td>
                  <td className={`py-3 px-4 text-xs font-bold uppercase ${getRiskColor(item.risk_level)}`}>
                    {item.risk_level}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 3: Timeline and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timeline roadmap */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-bold text-white mb-6">Quantum Computing Threat Roadmap</h3>
          <div className="border-l border-slate-800 pl-4 space-y-6">
            {[
              { year: '2026', title: 'NISQ Era Probing', desc: 'Noisy intermediate-scale quantum processors reach 1,000 physical qubits. Store-now-decrypt-later (SNDL) campaigns target banking SWIFT keys.' },
              { year: '2028', title: 'PQC Compliance Target', desc: 'NIST publishes final standard manuals for ML-KEM and ML-DSA. Central banks mandate post-quantum algorithms for public APIs.' },
              { year: '2030', title: 'Shor\'s Algorithm Threat', desc: 'Fault-tolerant quantum computing scales to critical threshold. RSA-2048 and ECC-P256 keys vulnerable to immediate decryption.' }
            ].map((node) => (
              <div key={node.year} className="relative">
                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 bg-purple-500 rounded-full" />
                <span className="text-[10px] text-purple-400 font-mono font-bold">{node.year}</span>
                <span className="text-sm font-bold text-white block mt-0.5">{node.title}</span>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Audit actions */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white uppercase tracking-wider mb-4">Urgent PQC Action Items</h3>
          
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
              <span className="font-semibold text-red-400 font-mono block">ACTION 1: UPDATE SWIFT GATEWAY KEYS</span>
              <p className="text-slate-300 leading-relaxed mt-1">SWIFT payload transport relies on vulnerable RSA-2048. Implement hybrid key wrapping using Kyber/ML-KEM as mandated by post-quantum guidelines.</p>
            </div>
            
            <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
              <span className="font-semibold text-amber-400 font-mono block">ACTION 2: DEPLOY HYBRID TLS 1.3 CERTIFICATES</span>
              <p className="text-slate-300 leading-relaxed mt-1">Configure Internet Banking endpoints to support Kyber-X25519 hybrid key exchange protocols on client browsers.</p>
            </div>

            <div className="p-3 bg-cyan-500/5 border border-cyan-500/10 rounded-xl">
              <span className="font-semibold text-cyan-400 font-mono block">ACTION 3: UPGRADE DATABASE DATA-AT-REST KEYS</span>
              <p className="text-slate-300 leading-relaxed mt-1">Upgrade AES-128 file-system block encryptions to AES-256 to restore symmetric Grover algorithm protection factors.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
