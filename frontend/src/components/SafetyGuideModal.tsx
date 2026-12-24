import React, { useState } from 'react';
import { Flame, HeartPulse, Mountain, ShieldCheck, Waves, WifiOff } from 'lucide-react';
import { Modal } from './Modal';
import { useLanguage } from '../lib/i18n';

const SAFETY_GUIDES = [
  {
    id: 'earthquake',
    title: 'Earthquake',
    icon: Mountain,
    color: 'text-amber-300 border-amber-400/35 bg-amber-500/15',
    steps: [
      'Drop, Cover, and Hold On beneath sturdy furniture away from windows.',
      'Stay inside until shaking stops; do not use elevators.',
      'After shaking, watch for aftershocks, damaged wiring, and gas leaks.',
      'Move to open assembly areas and check injured neighbors using safe egress.',
    ],
  },
  {
    id: 'flood',
    title: 'Flash Flood',
    icon: Waves,
    color: 'text-sky-300 border-sky-400/35 bg-sky-500/15',
    steps: [
      'Move immediately to higher ground; avoid basements and riverbanks.',
      'Never walk, swim, or drive through moving floodwater ("Turn Around, Don’t Drown").',
      'Disconnect main power only if dry and safe to reach.',
      'Keep emergency contacts, clean water, and flashlight ready.',
    ],
  },
  {
    id: 'fire',
    title: 'Fire & Smoke',
    icon: Flame,
    color: 'text-red-300 border-red-400/35 bg-red-500/15',
    steps: [
      'Stay low under rising smoke to breathe cleaner air.',
      'Feel closed doors with the back of your hand before opening.',
      'Use stairs and marked green EXIT corridors — never elevators.',
      'If clothes ignite: Stop, Drop, and Roll to smother flames.',
    ],
  },
  {
    id: 'first_aid',
    title: 'First-Aid Basics',
    icon: HeartPulse,
    color: 'text-emerald-300 border-emerald-400/35 bg-emerald-500/15',
    steps: [
      'Scene safety first — confirm hazards are clear before approaching.',
      'Severe bleeding: Apply firm direct pressure with clean dressing; elevate if no fracture.',
      'Unresponsive & breathing: Place in recovery position and monitor airway.',
      'Burns: Cool under clean running water for 10–20 minutes; do not apply ice or butter.',
    ],
  },
];

export const SafetyGuideModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { t } = useLanguage();
  const [tab, setTab] = useState('earthquake');
  const active = SAFETY_GUIDES.find((g) => g.id === tab) || SAFETY_GUIDES[0];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t.firstAid}
      subtitle="Cached locally inside the browser bundle for offline reference during emergencies."
      maxWidth="max-w-xl"
    >
      <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-200">
        <WifiOff className="h-3.5 w-3.5" /> {t.offlineReady}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SAFETY_GUIDES.map((g) => {
          const Icon = g.icon;
          const selected = tab === g.id;
          return (
            <button
              key={g.id}
              onClick={() => setTab(g.id)}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-xs font-semibold transition ${
                selected ? `${g.color} ring-1 ring-white/40` : 'border-blue-400/20 bg-navy-950/60 text-slate-300 hover:bg-navy-800/70'
              }`}
            >
              <Icon className="h-5 w-5" />
              {g.title}
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-blue-400/25 bg-navy-950/70 p-4">
        <h4 className="font-display text-base font-bold text-white">{active.title} Action Checklist</h4>
        <ol className="mt-3 space-y-2.5 text-sm text-slate-200">
          {active.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-amber-500">
                {i + 1}
              </span>
              <span className="text-xs leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3 text-[11px] text-amber-100">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <p>Educational quick-reference only. Always follow official emergency directives and seek trained medical professionals for real emergencies (112 / 911).</p>
      </div>
    </Modal>
  );
};
