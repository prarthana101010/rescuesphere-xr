import React, { useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';

interface Card {
  id: number;
  pairId: string;
  label: string;
  kind: 'hazard' | 'response';
}

const PAIRS: Array<[string, string, string]> = [
  ['flood', '🌊 Flash Flood', '🚤 High Ground & Boat'],
  ['quake', '🏚️ Earthquake', '🛡️ Drop, Cover, Hold'],
  ['fire', '🔥 Grease Fire', '🧯 Fire Blanket'],
  ['bleed', '🩸 Arterial Bleed', '🩹 Direct Pressure'],
  ['winter', '❄️ Blizzard', '🧣 Thermal Shelter'],
  ['heat', '☀️ Heatstroke', '💧 Shade & Rapid Cool'],
];

function buildDeck(): Card[] {
  const deck: Card[] = [];
  let id = 1;
  for (const [pairId, hz, rs] of PAIRS) {
    deck.push({ id: id++, pairId, label: hz, kind: 'hazard' });
    deck.push({ id: id++, pairId, label: rs, kind: 'response' });
  }
  return deck.sort(() => Math.random() - 0.5);
}

export const HazardMatchGame: React.FC<{ onHighScore: (score: number) => void }> = ({ onHighScore }) => {
  const [deck, setDeck] = useState<Card[]>(() => buildDeck());
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [tries, setTries] = useState(0);

  const flip = (card: Card) => {
    if (open.length === 2 || open.includes(card.id) || matched.includes(card.pairId)) return;
    const nextOpen = [...open, card.id];
    setOpen(nextOpen);
    if (nextOpen.length === 2) {
      setTries((t) => t + 1);
      const a = deck.find((c) => c.id === nextOpen[0])!;
      const b = deck.find((c) => c.id === nextOpen[1])!;
      if (a.pairId === b.pairId) {
        const nextMatched = [...matched, a.pairId];
        setMatched(nextMatched);
        setOpen([]);
        if (nextMatched.length === PAIRS.length) {
          onHighScore(Math.max(40, 160 - tries * 8));
        }
      } else {
        window.setTimeout(() => setOpen([]), 700);
      }
    }
  };

  const reset = () => {
    setDeck(buildDeck());
    setOpen([]);
    setMatched([]);
    setTries(0);
  };

  const won = matched.length === PAIRS.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-xs">
        <div className="flex gap-2">
          <span className="rounded border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-emerald-200">MATCHED {matched.length}/{PAIRS.length}</span>
          <span className="rounded border border-slate-400/25 bg-black/35 px-2.5 py-1 text-slate-200">MOVES {tries}</span>
        </div>
        <button onClick={reset} className="btn-secondary py-1 px-2.5 text-[11px]"><RotateCcw className="h-3.5 w-3.5" /> Shuffle</button>
      </div>

      {won ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
          <Trophy className="mx-auto h-10 w-10 text-amber-300" />
          <h3 className="mt-2 font-display text-2xl font-bold text-white">All Pairs Matched in {tries} moves!</h3>
          <button onClick={reset} className="btn-primary mt-4 text-xs"><RotateCcw className="h-4 w-4" /> Play Again</button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {deck.map((card) => {
            const shown = open.includes(card.id) || matched.includes(card.pairId);
            const isMatched = matched.includes(card.pairId);
            return (
              <button
                key={card.id}
                onClick={() => flip(card)}
                className={`flex h-20 items-center justify-center rounded-xl border px-2 text-center text-xs font-bold transition ${
                  isMatched
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                    : shown
                    ? 'border-sky-400 bg-sky-600/25 text-white'
                    : 'border-slate-400/20 bg-[#0b1526] text-slate-400 hover:border-sky-400/40'
                }`}
              >
                {shown ? card.label : '?'}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
