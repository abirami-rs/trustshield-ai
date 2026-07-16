import { useState, useEffect } from 'react';
import { GitBranch, AlertTriangle, ShieldCheck, Activity, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { demoGraphData } from '../data/demoData';
import { graphService } from '../services/api';

const nodeColors: Record<string, string> = {
  phone: 'fill-cyan-400 stroke-cyan-300',
  upi: 'fill-emerald-400 stroke-emerald-300',
  device: 'fill-amber-400 stroke-amber-300',
  bank_account: 'fill-purple-400 stroke-purple-300',
  victim: 'fill-red-400 stroke-red-300',
  suspect: 'fill-red-600 stroke-red-500'
};

const nodeLabels: Record<string, string> = {
  phone: 'Phone Number',
  upi: 'UPI ID',
  device: 'Device Fingerprint',
  bank_account: 'Bank Account',
  victim: 'Victim profile',
  suspect: 'Scam Suspect node'
};

export default function GraphIntelPage() {
  const [graphData, setGraphData] = useState(demoGraphData);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [nodeFilter, setNodeFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [highlightedNodes, setHighlightedNodes] = useState<string[]>([]);

  useEffect(() => {
    async function loadGraph() {
      try {
        const data = await graphService.getNetwork();
        if (data) setGraphData(data);
      } catch (e) {
        console.log('Using local fallback for graph data');
      }
    }
    loadGraph();
  }, []);

  // Filter nodes
  const filteredNodes = graphData.nodes.filter(n => {
    const matchesSearch = n.label.toLowerCase().includes(search.toLowerCase()) ||
                          n.id.toLowerCase().includes(search.toLowerCase());
    const matchesType = nodeFilter === 'all' || n.type === nodeFilter;
    return matchesSearch && matchesType;
  });

  const handleNodeClick = (node: any) => {
    setSelectedNode(node);
    
    // Find all connected edges
    const connectedEdges = graphData.edges.filter(
      e => e.source === node.id || e.target === node.id
    );

    // Get connected node IDs
    const connectedNodeIds = new Set<string>();
    connectedNodeIds.add(node.id);
    connectedEdges.forEach(e => {
      connectedNodeIds.add(e.source);
      connectedNodeIds.add(e.target);
    });

    setHighlightedNodes(Array.from(connectedNodeIds));
  };

  const clearHighlight = () => {
    setSelectedNode(null);
    setHighlightedNodes([]);
  };

  // Node coordinate generator for absolute positioning in SVG (responsive circle layout)
  const getNodeCoordinates = (index: number, total: number) => {
    const radius = 220;
    const centerX = 300;
    const centerY = 300;
    
    // Center some specific nodes for high-density visual correlation
    if (graphData.nodes[index].id === 's1') return { x: 300, y: 300 }; // Ring Leader center
    if (graphData.nodes[index].id === 'p1') return { x: 200, y: 220 }; // Suspect A
    if (graphData.nodes[index].id === 'u1') return { x: 400, y: 220 }; // scammer@ybl
    if (graphData.nodes[index].id === 'v1') return { x: 180, y: 380 }; // Victim 1
    if (graphData.nodes[index].id === 'b1') return { x: 420, y: 380 }; // Bank account 1

    const angle = (index / (total - 5)) * 2 * Math.PI;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  };

  // Pre-calculate positions
  const nodePositions = graphData.nodes.reduce((acc, node, idx) => {
    acc[node.id] = getNodeCoordinates(idx, graphData.nodes.length);
    return acc;
  }, {} as Record<string, { x: number, y: number }>);

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-2xl border-l-4 border-l-cyan-400">
        <h2 className="text-xl font-bold text-white">Fraud Graph Intelligence Network</h2>
        <p className="text-sm text-slate-400 mt-1">AI models correlate shared devices, burner phones, and money flow networks to map entire syndicate operations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls and filters */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Network Filters</h3>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search phone, UPI, account..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Node Type Filter</label>
              <select
                value={nodeFilter}
                onChange={(e) => setNodeFilter(e.target.value)}
                className="w-full px-4 py-2 bg-slate-900/50 border border-slate-700/50 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="all">All Entities</option>
                <option value="phone">Phones</option>
                <option value="upi">UPI IDs</option>
                <option value="device">Devices</option>
                <option value="bank_account">Bank Accounts</option>
                <option value="victim">Victims</option>
                <option value="suspect">Suspects</option>
              </select>
            </div>
          </div>

          {/* Legend */}
          <div className="border-t border-slate-800/80 pt-6 space-y-2.5">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Entity Legend</h4>
            {Object.entries(nodeColors).map(([type, colorClass]) => (
              <div key={type} className="flex items-center gap-2.5 text-xs text-slate-300">
                <span className={`w-3.5 h-3.5 rounded-full ${colorClass.split(' ')[0]} border border-white/20`} />
                <span className="capitalize">{type.replace('_', ' ')}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive SVG Network Canvas */}
        <div className="lg:col-span-2 glass-card p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-center justify-center min-h-[500px] relative overflow-hidden">
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800 text-[10px] text-slate-400">
            <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Interactive Cluster Visualizer</span>
          </div>

          <svg width="600" height="600" className="max-w-full h-auto">
            {/* Render edges */}
            {graphData.edges.map((edge, idx) => {
              const start = nodePositions[edge.source];
              const end = nodePositions[edge.target];
              if (!start || !end) return null;
              
              const isHighlighted = highlightedNodes.length === 0 || 
                (highlightedNodes.includes(edge.source) && highlightedNodes.includes(edge.target));

              return (
                <g key={idx}>
                  <line
                    x1={start.x}
                    y1={start.y}
                    x2={end.x}
                    y2={end.y}
                    stroke={isHighlighted ? "#06b6d4" : "#1e293b"}
                    strokeWidth={isHighlighted ? 2.5 : 1}
                    strokeOpacity={isHighlighted ? 0.8 : 0.25}
                    className="transition-all duration-300"
                  />
                  {isHighlighted && edge.label && (
                    <text
                      x={(start.x + end.x) / 2}
                      y={(start.y + end.y) / 2 - 4}
                      fill="#e2e8f0"
                      fontSize={8}
                      textAnchor="middle"
                      className="font-mono bg-slate-950 p-0.5 rounded"
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Render nodes */}
            {filteredNodes.map((node) => {
              const pos = nodePositions[node.id];
              if (!pos) return null;

              const isHighlighted = highlightedNodes.length === 0 || highlightedNodes.includes(node.id);
              const isSelected = selectedNode?.id === node.id;

              return (
                <g
                  key={node.id}
                  onClick={() => handleNodeClick(node)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSelected ? 16 : isHighlighted ? 12 : 8}
                    className={`${nodeColors[node.type] || 'fill-slate-500'} transition-all duration-300`}
                    strokeWidth={isSelected ? 3 : 1.5}
                    style={{
                      filter: isSelected ? 'drop-shadow(0 0 8px rgba(6,182,212,0.6))' : 'none',
                      opacity: isHighlighted ? 1 : 0.3
                    }}
                  />
                  {isHighlighted && (
                    <text
                      x={pos.x}
                      y={pos.y + 24}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize={9}
                      className="font-semibold select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none"
                    >
                      {node.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Inspector Details */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl flex flex-col justify-between min-h-[300px]">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">{selectedNode.label}</h3>
                    <span className="text-[10px] text-slate-500 font-mono capitalize">{nodeLabels[selectedNode.type]}</span>
                  </div>
                  <button onClick={clearHighlight} className="text-xs text-cyan-400 hover:underline">Clear</button>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-900 space-y-3">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Entity Risk Assessment</span>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${selectedNode.risk_score > 75 ? 'bg-red-500' : selectedNode.risk_score > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${selectedNode.risk_score}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-white">{selectedNode.risk_score}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Node Metadata</span>
                    <div className="space-y-1.5 mt-1 text-[11px]">
                      {Object.entries(selectedNode.metadata || {}).map(([k, v]: any) => (
                        <div key={k} className="flex justify-between">
                          <span className="text-slate-400 capitalize">{k}</span>
                          <span className="text-white font-semibold font-mono">{v.toString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedNode.risk_score > 75 ? (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-start gap-2 leading-relaxed">
                    <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Scam Cluster member. Immediate transaction blocking rules applied for associated links.</span>
                  </div>
                ) : (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-start gap-2 leading-relaxed">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Profile clean. Low risk connection path.</span>
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <GitBranch className="w-12 h-12 text-slate-700 animate-pulse mb-3" />
                <p className="text-xs">Click any node on the graph network canvas to inspect details and highlights.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
