import { motion } from 'framer-motion';

interface RiskBadgeProps {
  level: 'critical' | 'high' | 'medium' | 'low' | 'info';
  animate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const levelStyles = {
  critical: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/40', dot: 'bg-red-500' },
  high: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/40', dot: 'bg-orange-500' },
  medium: { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'border-amber-500/40', dot: 'bg-amber-500' },
  low: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/40', dot: 'bg-emerald-500' },
  info: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/40', dot: 'bg-blue-500' },
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export default function RiskBadge({ level, animate = false, size = 'md' }: RiskBadgeProps) {
  const styles = levelStyles[level];
  const sz = sizeStyles[size];

  return (
    <motion.span
      initial={animate ? { scale: 0 } : undefined}
      animate={animate ? { scale: 1 } : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold border ${styles.bg} ${styles.text} ${styles.border} ${sz} uppercase tracking-wider`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${styles.dot} ${level === 'critical' ? 'animate-pulse' : ''}`} />
      {level}
    </motion.span>
  );
}
