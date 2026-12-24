import React from 'react';
import { FlaskConical } from 'lucide-react';

export const SimulatedBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'SIMULATED DATA',
  className = '',
}) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-200 ${className}`}
    title="Demonstration / simulated training data — not connected to live external emergency telemetry."
  >
    <FlaskConical className="h-3 w-3" />
    {label}
  </span>
);
