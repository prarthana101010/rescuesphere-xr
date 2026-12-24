import React from 'react';
import { ShieldAlert } from 'lucide-react';

export const TriageDisclaimer: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div
    className={`flex items-start gap-3 rounded-2xl border border-amber-400/35 bg-amber-500/10 ${
      compact ? 'px-3.5 py-2.5' : 'px-4 py-3'
    } text-amber-100`}
  >
    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
    <p className="text-xs leading-relaxed">
      <span className="font-semibold text-amber-200">Clinical Responsibility Notice:</span> Triage categories
      (RED / YELLOW / GREEN / BLACK) must always be assigned and verified by trained medical or emergency personnel.
      This platform assists documentation, coordination, and XR training — it does not issue automated medical diagnoses.
    </p>
  </div>
);
