import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface RiskMeterProps {
  score: number;
  size?: number;
  label?: string;
  showLabel?: boolean;
}

export default function RiskMeter({ score, size = 120, label, showLabel = true }: RiskMeterProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - 16) / 2;
  const circumference = Math.PI * radius; // semi-circle
  const strokeWidth = 8;
  const center = size / 2;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const progress = (animatedScore / 100) * circumference;

  const getColor = (s: number) => {
    if (s >= 80) return { stroke: '#ef4444', text: 'text-red-400', label: 'Critical' };
    if (s >= 60) return { stroke: '#f59e0b', text: 'text-amber-400', label: 'High' };
    if (s >= 40) return { stroke: '#eab308', text: 'text-yellow-400', label: 'Medium' };
    if (s >= 20) return { stroke: '#22d3ee', text: 'text-cyan-400', label: 'Low' };
    return { stroke: '#10b981', text: 'text-emerald-400', label: 'Safe' };
  };

  const color = getColor(animatedScore);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center"
    >
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Background arc */}
        <path
          d={`M ${strokeWidth} ${center} A ${radius} ${radius} 0 0 1 ${size - strokeWidth} ${center}`}
          fill="none"
          stroke="#1e293b"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Colored arc */}
        <path
          d={`M ${strokeWidth} ${center} A ${radius} ${radius} 0 0 1 ${size - strokeWidth} ${center}`}
          fill="none"
          stroke={color.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{
            transition: 'stroke-dasharray 1.5s ease-out, stroke 0.5s ease',
            filter: `drop-shadow(0 0 6px ${color.stroke}50)`,
          }}
        />
        {/* Score text */}
        <text
          x={center}
          y={center - 5}
          textAnchor="middle"
          className={`text-2xl font-bold fill-current ${color.text}`}
          style={{ fontSize: size / 4 }}
        >
          {animatedScore}
        </text>
        <text
          x={center}
          y={center + size / 8}
          textAnchor="middle"
          className="fill-slate-400"
          style={{ fontSize: size / 10 }}
        >
          / 100
        </text>
      </svg>
      {showLabel && (
        <p className={`text-sm font-semibold mt-1 ${color.text}`}>
          {label || color.label}
        </p>
      )}
    </motion.div>
  );
}
