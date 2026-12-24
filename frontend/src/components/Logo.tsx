import React from 'react';

export const Logo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#b84f26] to-[#7c2f14] shadow-sm">
      <svg viewBox="0 0 36 36" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
        <circle cx="18" cy="18" r="11" strokeOpacity="0.92" />
        <ellipse cx="18" cy="18" rx="11" ry="5" transform="rotate(-24 18 18)" stroke="#fde68a" strokeWidth="1.8" />
        <path d="M18 12v12M12 18h12" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-[#fbf7f0]" />
    </div>
    {!compact && (
      <div className="leading-none">
        <div className="font-display text-base font-bold tracking-tight text-[#2a1c12]">
          RescueSphere <span className="text-[#a64720]">XR</span>
        </div>
        <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#7c6250]">
          Triage · Disaster Response
        </div>
      </div>
    )}
  </div>
);
