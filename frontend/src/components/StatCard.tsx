import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  accent?: 'cyan' | 'blue' | 'red' | 'amber' | 'green' | 'purple';
  badge?: string;
  onClick?: () => void;
}

const ACCENTS = {
  cyan: 'from-cyan-500/25 to-blue-600/10 text-cyan-300 border-cyan-400/25',
  blue: 'from-blue-500/25 to-indigo-600/10 text-blue-300 border-blue-400/25',
  red: 'from-red-500/25 to-rose-600/10 text-red-300 border-red-400/25',
  amber: 'from-amber-500/25 to-orange-600/10 text-amber-300 border-amber-400/25',
  green: 'from-emerald-500/25 to-teal-600/10 text-emerald-300 border-emerald-400/25',
  purple: 'from-purple-500/25 to-indigo-600/10 text-purple-300 border-purple-400/25',
};

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'cyan',
  badge,
  onClick,
}) => {
  const accentCls = ACCENTS[accent];
  return (
    <div
      onClick={onClick}
      className={`glass-card group relative overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-200/75">{title}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-white">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-300/80">{subtitle}</p>}
        </div>
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accentCls}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {badge && (
        <span className="mt-3 inline-block rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-cyan-200">
          {badge}
        </span>
      )}
    </div>
  );
};
