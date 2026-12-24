import React, { useEffect, useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';

interface BagItem {
  id: string;
  label: string;
  icon: string;
  essential: boolean;
}

const ITEMS: BagItem[] = [
  { id: 'water', label: 'Potable Water (3L)', icon: '💧', essential: true },
  { id: 'firstaid', label: 'First-Aid Kit', icon: '🩹', essential: true },
  { id: 'flashlight', label: 'Flashlight + Cells', icon: '🔦', essential: true },
  { id: 'whistle', label: 'Signal Whistle', icon: '📣', essential: true },
  { id: 'blanket', label: 'Thermal Blanket', icon: '🧣', essential: true },
  { id: 'powerbank', label: 'Charged Power Bank', icon: '🔋', essential: true },
  { id: 'ors', label: 'ORS / Dry Rations', icon: '🥫', essential: true },
  { id: 'docs', label: 'Waterproof ID Copy', icon: '🪪', essential: true },
  { id: 'vase', label: 'Heavy Glass Vase', icon: '🏺', essential: false },
  { id: 'tv', label: 'TV Remote Control', icon: '📺', essential: false },
  { id: 'icecream', label: 'Ice Cream Tub', icon: '🍨', essential: false },
  { id: 'candles', label: 'Open Candles (Gas)', icon: '🕯️', essential: false },
];

export const GoBagPackerGame: React.FC<{ onHighScore: (score: number) => void }> = ({ onHighScore }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const totalEssentials = ITEMS.filter((i) => i.essential).length;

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

  const toggle = (item: BagItem) => {
    if (done || picked.includes(item.id)) return;
    const next = [...picked, item.id];
    setPicked(next);
    if (item.essential) {
      const nextScore = score + 15;
      setScore(nextScore);
      const got = next.filter((id) => ITEMS.find((x) => x.id === id)?.essential).length;
      if (got === totalEssentials) {
        setScore(nextScore + timeLeft);
        setDone(true);
      }
    } else {
      setScore((s) => Math.max(0, s - 10));
    }
  };

  const reset = () => {
    setPicked([]);
    setTimeLeft(30);
    setScore(0);
    setDone(false);
  };

  const packedGood = picked.filter((id) => ITEMS.find((x) => x.id === id)?.essential).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex gap-2">
          <span className="rounded border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-emerald-200">PACKED {packedGood}/{totalEssentials}</span>
          <span className="rounded border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200">SCORE {score}</span>
          <span className="rounded border border-slate-400/25 bg-black/35 px-2.5 py-1 text-slate-200">⏱ {timeLeft}s</span>
        </div>
        <button onClick={reset} className="btn-secondary py-1 px-2.5 text-[11px]"><RotateCcw className="h-3.5 w-3.5" /> Reset</button>
      </div>

      {done ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
          <Trophy className="mx-auto h-10 w-10 text-amber-300" />
          <h3 className="mt-2 font-display text-2xl font-bold text-white">Go-Bag Ready! Score: {score}</h3>
          <p className="mt-1 text-xs text-slate-300">Packed {packedGood}/{totalEssentials} essential survival items with {timeLeft}s remaining.</p>
          <button onClick={reset} className="btn-primary mt-4 text-xs"><RotateCcw className="h-4 w-4" /> Pack Again</button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {ITEMS.map((item) => {
            const isPicked = picked.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => toggle(item)}
                disabled={isPicked}
                className={`rounded-xl border p-3.5 text-center transition ${
                  isPicked
                    ? item.essential
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                      : 'border-red-400 bg-red-500/20 text-red-100'
                    : 'border-slate-400/20 bg-[#070f1d] text-slate-100 hover:border-sky-400/50 hover:bg-[#0f1d35]'
                }`}
              >
                <div className="text-2xl">{item.icon}</div>
                <div className="mt-1.5 text-xs font-semibold">{item.label}</div>
                {isPicked && <div className="mt-1 font-mono text-[9px] uppercase">{item.essential ? 'ESSENTIAL ✓' : 'AVOID ✕'}</div>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
