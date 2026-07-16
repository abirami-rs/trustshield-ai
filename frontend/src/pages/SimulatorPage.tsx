import { useState } from 'react';
import { FlaskConical, Play, RefreshCw, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { demoSimulationScenarios } from '../data/demoData';

export default function SimulatorPage() {
  const [scenarios] = useState(demoSimulationScenarios);
  const [selectedScenario, setSelectedScenario] = useState<typeof demoSimulationScenarios[0] | null>(null);
  const [running, setRunning] = useState(false);
  const [stepsVisible, setStepsVisible] = useState<any[]>([]);
  const [simulationComplete, setSimulationComplete] = useState(false);

  const handleSelectScenario = (sc: typeof demoSimulationScenarios[0]) => {
    setSelectedScenario(sc);
    setRunning(false);
    setStepsVisible([]);
    setSimulationComplete(false);
  };

  const startSimulation = async () => {
    if (!selectedScenario) return;
    setRunning(true);
    setStepsVisible([]);
    setSimulationComplete(false);

    // We can simulate steps sequentially on the client to make it interactive and impressive
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < selectedScenario.steps.length) {
        const nextStep = selectedScenario.steps[stepIndex];
        setStepsVisible((prev) => [...prev, nextStep]);
        stepIndex++;
      } else {
        clearInterval(interval);
        setSimulationComplete(true);
        setRunning(false);
      }
    }, 2500); // 2.5 seconds per step for scanning animation feel
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-400';
    if (score >= 50) return 'text-amber-400';
    return 'text-emerald-400';
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">TrustShield Fraud Attack Simulator</h2>
        <p className="text-sm text-slate-400 mt-1">Run simulated attack vectors to benchmark the context correlation engine's detection speed and block thresholds.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenarios Grid */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Choose Attack Vector</h3>
          <div className="space-y-3">
            {scenarios.map((sc) => (
              <div
                key={sc.id}
                onClick={() => handleSelectScenario(sc)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3 justify-between ${
                  selectedScenario?.id === sc.id
                    ? 'border-cyan-500 bg-cyan-500/5 text-cyan-400'
                    : 'border-slate-800 bg-slate-900/40 text-slate-300 hover:border-slate-700/50'
                }`}
              >
                <div>
                  <h4 className="text-xs font-bold text-white">{sc.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">{sc.description}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider flex-shrink-0 ${
                  sc.difficulty === 'hard' ? 'bg-red-500/10 text-red-400 border border-red-500/10' : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                }`}>
                  {sc.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Simulator Feed */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[500px]">
          {selectedScenario ? (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              {/* Scenario details */}
              <div className="flex justify-between items-start gap-4 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedScenario.name} Simulation</h3>
                  <span className="text-[10px] text-slate-500 font-mono">CATEGORY: {selectedScenario.category}</span>
                </div>
                {!running && !simulationComplete && (
                  <button
                    onClick={startSimulation}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-bold rounded-xl flex items-center gap-2 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" /> Run Simulation
                  </button>
                )}
                {running && (
                  <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Correlating Signals...
                  </div>
                )}
                {simulationComplete && (
                  <button
                    onClick={startSimulation}
                    className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2 hover:bg-slate-700 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Run Again
                  </button>
                )}
              </div>

              {/* Timeline progression */}
              <div className="flex-1 my-6 overflow-y-auto max-h-[300px] space-y-4 border-l border-slate-850 pl-4 relative">
                <AnimatePresence>
                  {stepsVisible.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="relative"
                    >
                      <div className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${
                        step.detection_point ? 'bg-red-500 scale-125 animate-ping' : 'bg-cyan-500'
                      }`} />
                      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                        <span>STEP {step.step_number} • TIMELINE {step.timestamp}</span>
                        <span className={`font-bold ${getRiskColor(step.risk_score)}`}>
                          Risk Index: {step.risk_score}%
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white mt-1">{step.event}</h4>
                      
                      <div className="mt-2 p-3 bg-slate-950/60 border border-slate-900 rounded-xl">
                        <span className="text-[9px] font-mono text-cyan-400 block uppercase">Telemetry Correlation Analysis</span>
                        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{step.ai_analysis}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Simulation outcome dashboard */}
              <div className="border-t border-slate-800/80 pt-6 mt-auto">
                {simulationComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl flex flex-col sm:flex-row items-center gap-4 justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">CORRELATION BLOCK TRIGGERED</h4>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                          Fraud detected at step {selectedScenario.steps.findIndex(s => s.detection_point) + 1}. Egress banking transfers frozen successfully.
                        </p>
                      </div>
                    </div>
                    <span className="px-3.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-bold uppercase tracking-wider">
                      Fraud Prevented
                    </span>
                  </motion.div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <FlaskConical className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
              <p className="text-xs">Select an attack scenario from the registry menu to load the simulator.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
