import React, { useEffect, useState } from 'react';
import { RotateCcw, ShieldAlert, Trophy } from 'lucide-react';
import type { TriageCategory } from '../../types';
import { TRIAGE_META } from '../../lib/utils';

interface CaseItem {
  id: string;
  injury: string;
  rr: string;
  perfusion: string;
  mental: string;
  walk: boolean;
  answer: TriageCategory;
  note: string;
}

const CASES: CaseItem[] = [
  { id: 'C-01', injury: 'Walking around scene with minor wrist scrape.', rr: '16/m', perfusion: '1.1s', mental: 'Alert', walk: true, answer: 'GREEN', note: 'Ambulatory minor injury → GREEN.' },
  { id: 'C-02', injury: 'Crush injury to femur, pale, sweating heavily.', rr: '34/m', perfusion: '3.6s', mental: 'Confused', walk: false, answer: 'RED', note: 'RR > 30 and cap refill > 2s → RED Immediate.' },
  { id: 'C-03', injury: 'Closed ankle fracture, calm, shivering.', rr: '20/m', perfusion: '1.5s', mental: 'Alert', walk: false, answer: 'YELLOW', note: 'Non-ambulatory but stable vitals → YELLOW Delayed.' },
  { id: 'C-04', injury: 'Severe head trauma; no breathing after jaw thrust.', rr: '0/m', perfusion: 'No pulse', mental: 'Unresponsive', walk: false, answer: 'BLACK', note: 'Apneic after airway maneuver (START protocol) → BLACK.' },
  { id: 'C-05', injury: 'Facial soot, hoarse cough, inhalation distress.', rr: '35/m', perfusion: '2.9s', mental: 'Anxious', walk: false, answer: 'RED', note: 'Airway burn risk with RR > 30 → RED.' },
  { id: 'C-06', injury: 'Superficial cut on forearm, helps others walk.', rr: '18/m', perfusion: '1.2s', mental: 'Alert', walk: true, answer: 'GREEN', note: 'Walking wounded → GREEN.' },
  { id: 'C-07', injury: 'Blunt chest contusion, obeys all commands.', rr: '22/m', perfusion: '1.7s', mental: 'Alert', walk: false, answer: 'YELLOW', note: 'RR < 30, perfusion < 2s, follows commands → YELLOW.' },
  { id: 'C-08', injury: 'Arterial forearm bleed, tourniquet just placed.', rr: '28/m', perfusion: '3.4s', mental: 'Dizzy', walk: false, answer: 'RED', note: 'Impaired perfusion (>2s) & severe bleed → RED.' },
  { id: 'C-09', injury: 'Dislocated shoulder, sitting upright, lucid.', rr: '19/m', perfusion: '1.4s', mental: 'Alert', walk: false, answer: 'YELLOW', note: 'Stable vitals, needs transport → YELLOW.' },
  { id: 'C-10', injury: 'Low shallow breaths after smoke exposure.', rr: '8/m', perfusion: '3.1s', mental: 'Pain only', walk: false, answer: 'RED', note: 'RR < 10 and altered mental status → RED.' },
];

export const TriageRushGame: React.FC<{ onHighScore: (score: number) => void }> = ({ onHighScore }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);

  const current = CASES[idx % CASES.length];

  useEffect(() => {
    if (done) return;
    const t = window.setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          setDone(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [done]);

  useEffect(() => {
    if (done) onHighScore(score);
  }, [done, score, onHighScore]);

  const pick = (cat: TriageCategory) => {
    if (done || feedback) return;
    const ok = cat === current.answer;
    if (ok) {
      const gained = 10 + streak * 2;
      setScore((s) => s + gained);
      setStreak((st) => st + 1);
      setFeedback({ ok: true, text: `Correct (+${gained}) · ${current.note}` });
    } else {
      setStreak(0);
      setFeedback({ ok: false, text: `Reference: ${current.answer} · ${current.note}` });
    }
    window.setTimeout(() => {
      setFeedback(null);
      if (idx + 1 >= CASES.length) setDone(true);
      else setIdx((i) => i + 1);
    }, 950);
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(60);
    setFeedback(null);
    setDone(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex gap-3">
          <span className="rounded border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-sky-200">SCORE {score}</span>
          <span className="rounded border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200">STREAK ×{streak}</span>
          <span className={`rounded border px-2.5 py-1 ${timeLeft <= 10 ? 'border-red-400/50 bg-red-500/20 text-red-200 animate-pulse' : 'border-slate-400/25 bg-black/30 text-slate-200'}`}>
            ⏱ {timeLeft}s
          </span>
        </div>
        <span className="text-slate-400">Case {Math.min(idx + 1, CASES.length)}/{CASES.length}</span>
      </div>

      {done ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
          <Trophy className="mx-auto h-10 w-10 text-amber-300" />
          <h3 className="mt-2 font-display text-2xl font-bold text-white">Round Complete! Score: {score}</h3>
          <p className="mt-1 text-xs text-slate-300">Practice game only — real-world triage remains the responsibility of trained personnel.</p>
          <button onClick={reset} className="btn-primary mt-4 text-xs"><RotateCcw className="h-4 w-4" /> Play Again</button>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-400/20 bg-[#070f1d] p-5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">SIMULATED CASUALTY · {current.id}</span>
          <p className="mt-1.5 text-base font-semibold text-white">{current.injury}</p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 font-mono text-xs">
            <div className="rounded-lg border border-slate-400/15 bg-black/35 p-2.5"><span className="block text-[9px] text-slate-400">RESPIRATIONS</span><strong className="text-white">{current.rr}</strong></div>
            <div className="rounded-lg border border-slate-400/15 bg-black/35 p-2.5"><span className="block text-[9px] text-slate-400">CAP REFILL</span><strong className="text-white">{current.perfusion}</strong></div>
            <div className="rounded-lg border border-slate-400/15 bg-black/35 p-2.5"><span className="block text-[9px] text-slate-400">MENTAL</span><strong className="text-white">{current.mental}</strong></div>
            <div className="rounded-lg border border-slate-400/15 bg-black/35 p-2.5"><span className="block text-[9px] text-slate-400">CAN WALK</span><strong className="text-white">{current.walk ? 'YES' : 'NO'}</strong></div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {(['RED', 'YELLOW', 'GREEN', 'BLACK'] as TriageCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => pick(cat)}
                className={`rounded-lg border px-3 py-3 text-xs font-extrabold tracking-wider transition active:scale-95 ${TRIAGE_META[cat].badge}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {feedback && (
            <div className={`mt-3 rounded-lg border px-3 py-2 text-xs font-medium ${feedback.ok ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100' : 'border-amber-400/40 bg-amber-500/15 text-amber-100'}`}>
              {feedback.text}
            </div>
          )}
        </div>
      )}

      <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <ShieldAlert className="h-3.5 w-3.5 text-amber-300 shrink-0" />
        Educational START triage drill only — never a substitute for clinical judgement.
      </p>
    </div>
  );
};
