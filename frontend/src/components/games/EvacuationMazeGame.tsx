import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Trophy } from 'lucide-react';

interface LevelDef {
  size: number;
  start: [number, number];
  exit: [number, number];
  hazards: Array<[number, number]>;
  civilians: Array<[number, number]>;
  label: string;
}

const LEVELS: LevelDef[] = [
  {
    label: 'Flood Zone Alpha',
    size: 7,
    start: [0, 0],
    exit: [6, 6],
    hazards: [[2, 1], [2, 2], [4, 2], [1, 4], [4, 4], [5, 3]],
    civilians: [[0, 3], [3, 1], [5, 5]],
  },
  {
    label: 'Urban Fire Corridor',
    size: 7,
    start: [0, 6],
    exit: [6, 0],
    hazards: [[1, 4], [2, 4], [3, 3], [3, 2], [4, 4], [5, 2], [2, 1]],
    civilians: [[1, 2], [4, 5], [5, 1]],
  },
  {
    label: 'Blizzard Ridge Rescue',
    size: 7,
    start: [3, 6],
    exit: [3, 0],
    hazards: [[1, 5], [5, 5], [2, 3], [3, 3], [4, 3], [1, 2], [5, 2], [2, 1]],
    civilians: [[0, 3], [6, 3], [4, 1]],
  },
];

const keyOf = (x: number, y: number) => `${x},${y}`;

export const EvacuationMazeGame: React.FC<{ onHighScore: (score: number) => void }> = ({ onHighScore }) => {
  const [lvlIdx, setLvlIdx] = useState(0);
  const lvl = LEVELS[lvlIdx];
  const [pos, setPos] = useState<[number, number]>(lvl.start);
  const [rescued, setRescued] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('Rescue all civilians (🧑), dodge hazards (⚠️), reach EXIT (🚪)!');
  const [victory, setVictory] = useState(false);

  const resetLevel = useCallback((nextIdx: number, resetTotal = false) => {
    const next = LEVELS[nextIdx];
    setLvlIdx(nextIdx);
    setPos(next.start);
    setRescued([]);
    setMoves(0);
    setVictory(false);
    if (resetTotal) setScore(0);
    setMsg(`Level ${nextIdx + 1}: ${next.label}`);
  }, []);

  const move = useCallback(
    (dx: number, dy: number) => {
      if (victory) return;
      const nx = Math.max(0, Math.min(lvl.size - 1, pos[0] + dx));
      const ny = Math.max(0, Math.min(lvl.size - 1, pos[1] + dy));
      if (nx === pos[0] && ny === pos[1]) return;

      const isHazard = lvl.hazards.some(([hx, hy]) => hx === nx && hy === ny);
      if (isHazard) {
        setMsg('⚠️ Hazard hit! Returned to safe start.');
        setPos(lvl.start);
        setScore((s) => Math.max(0, s - 10));
        return;
      }

      setPos([nx, ny]);
      setMoves((m) => m + 1);

      const ck = keyOf(nx, ny);
      let nextRescued = rescued;
      if (lvl.civilians.some(([cx, cy]) => cx === nx && cy === ny) && !rescued.includes(ck)) {
        nextRescued = [...rescued, ck];
        setRescued(nextRescued);
        setScore((s) => s + 30);
        setMsg(`✅ Civilian rescued! (${nextRescued.length}/${lvl.civilians.length})`);
      }

      if (nx === lvl.exit[0] && ny === lvl.exit[1]) {
        if (nextRescued.length === lvl.civilians.length) {
          const bonus = Math.max(10, 60 - moves);
          const newTotal = score + bonus + 30;
          setScore(newTotal);
          if (lvlIdx + 1 < LEVELS.length) {
            setMsg(`🎉 Sector cleared (+${bonus} speed bonus)! Advancing…`);
            window.setTimeout(() => resetLevel(lvlIdx + 1), 700);
          } else {
            setVictory(true);
            onHighScore(newTotal);
            setMsg('🏆 All sectors evacuated safely!');
          }
        } else {
          setMsg(`Rescue all ${lvl.civilians.length} civilians before exiting!`);
        }
      }
    },
    [lvl, lvlIdx, moves, onHighScore, pos, rescued, resetLevel, score, victory]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); move(0, -1); }
      if (k === 'arrowdown' || k === 's') { e.preventDefault(); move(0, 1); }
      if (k === 'arrowleft' || k === 'a') { e.preventDefault(); move(-1, 0); }
      if (k === 'arrowright' || k === 'd') { e.preventDefault(); move(1, 0); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex flex-wrap gap-2">
          <span className="rounded border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-sky-200">LVL {lvlIdx + 1}/{LEVELS.length}</span>
          <span className="rounded border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-emerald-200">SAVED {rescued.length}/{lvl.civilians.length}</span>
          <span className="rounded border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200">SCORE {score}</span>
        </div>
        <button onClick={() => resetLevel(0, true)} className="btn-secondary py-1 px-2.5 text-[11px]">
          <RotateCcw className="h-3.5 w-3.5" /> Restart
        </button>
      </div>

      <p className="rounded-lg border border-slate-400/20 bg-black/35 px-3 py-2 text-xs text-slate-200">{msg}</p>

      {victory ? (
        <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
          <Trophy className="mx-auto h-10 w-10 text-amber-300" />
          <h3 className="mt-2 font-display text-2xl font-bold text-white">Mission Complete! Score: {score}</h3>
          <button onClick={() => resetLevel(0, true)} className="btn-primary mt-4 text-xs"><RotateCcw className="h-4 w-4" /> Play Again</button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-center">
          <div
            className="grid gap-1.5 rounded-xl border border-slate-400/25 bg-[#060c17] p-3"
            style={{ gridTemplateColumns: `repeat(${lvl.size}, minmax(36px, 44px))` }}
          >
            {Array.from({ length: lvl.size * lvl.size }).map((_, i) => {
              const x = i % lvl.size;
              const y = Math.floor(i / lvl.size);
              const isPlayer = pos[0] === x && pos[1] === y;
              const isExit = lvl.exit[0] === x && lvl.exit[1] === y;
              const isHazard = lvl.hazards.some(([hx, hy]) => hx === x && hy === y);
              const isCiv = lvl.civilians.some(([cx, cy]) => cx === x && cy === y) && !rescued.includes(keyOf(x, y));

              return (
                <div
                  key={i}
                  className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-lg border text-lg transition ${
                    isPlayer
                      ? 'border-sky-300 bg-sky-600/80 shadow-md'
                      : isExit
                      ? 'border-emerald-400/60 bg-emerald-600/30'
                      : isHazard
                      ? 'border-red-500/45 bg-red-950/60'
                      : isCiv
                      ? 'border-amber-400/50 bg-amber-500/20'
                      : 'border-slate-500/15 bg-[#0c1628]'
                  }`}
                >
                  {isPlayer ? '🚑' : isExit ? '🚪' : isHazard ? '⚠️' : isCiv ? '🧑' : ''}
                </div>
              );
            })}
          </div>

          {/* Mobile & mouse touch D-pad */}
          <div className="flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Move (WASD / Tap)</span>
            <button onClick={() => move(0, -1)} className="btn-secondary h-11 w-11 p-0" aria-label="Up"><ArrowUp className="h-5 w-5" /></button>
            <div className="flex gap-2">
              <button onClick={() => move(-1, 0)} className="btn-secondary h-11 w-11 p-0" aria-label="Left"><ArrowLeft className="h-5 w-5" /></button>
              <button onClick={() => move(0, 1)} className="btn-secondary h-11 w-11 p-0" aria-label="Down"><ArrowDown className="h-5 w-5" /></button>
              <button onClick={() => move(1, 0)} className="btn-secondary h-11 w-11 p-0" aria-label="Right"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
