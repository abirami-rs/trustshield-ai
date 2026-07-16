import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: number;
  variant?: 'cyan' | 'red' | 'amber' | 'emerald' | 'purple';
  prefix?: string;
  suffix?: string;
  delay?: number;
}

const variantStyles = {
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400', glow: 'hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]' },
  red: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', glow: 'hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]' },
  amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', glow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', glow: 'hover:shadow-[0_0_20px_rgba(139,92,246,0.2)]' },
};

export default function StatCard({ icon: Icon, label, value, trend, variant = 'cyan', prefix = '', suffix = '', delay = 0 }: StatCardProps) {
  const styles = variantStyles[variant];
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = typeof value === 'number' ? value : parseFloat(value.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    if (isNaN(numericValue)) return;
    const duration = 1500;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [numericValue]);

  const formattedValue = typeof value === 'string' ? value : `${prefix}${displayValue.toLocaleString('en-IN')}${suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card p-6 ${styles.glow} transition-all duration-300 group cursor-default`}
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${styles.bg} ${styles.border} border`}>
          <Icon className={`w-6 h-6 ${styles.text}`} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-slate-400 text-sm font-medium">{label}</p>
        <p className={`text-2xl font-bold mt-1 ${styles.text} group-hover:scale-105 transition-transform origin-left`}>
          {formattedValue}
        </p>
      </div>
    </motion.div>
  );
}
