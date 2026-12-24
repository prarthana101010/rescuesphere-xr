import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import type { WeatherMode } from '../../lib/weather';

interface Entity {
  x: number;
  y: number;
  vy: number;
  kind: 'aid' | 'hazard';
}

export const WeatherReflexGame: React.FC<{ weatherMode: WeatherMode; onHighScore: (score: number) => void }> = ({
  weatherMode,
  onHighScore,
}) => {
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [playerX, setPlayerX] = useState(50);
  const [items, setItems] = useState<Entity[]>([]);
  const [over, setOver] = useState(false);

  const playerRef = useRef(50);
  playerRef.current = playerX;

  const hazardEmoji =
    weatherMode === 'winter' ? '🧊' : weatherMode === 'sunny' ? '🔥' : weatherMode === 'fog' ? '🪨' : '⚡';
  const aidEmoji = weatherMode === 'sunny' ? '💧' : '🧰';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') setPlayerX((x) => Math.max(6, x - 7));
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') setPlayerX((x) => Math.min(94, x + 7));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  useEffect(() => {
    if (!running || over) return;
    let spawnTick = 0;
    const id = window.setInterval(() => {
      spawnTick += 1;
      setItems((prev) => {
        const next: Entity[] = [];
        for (const it of prev) {
          const ny = it.y + it.vy;
          if (ny >= 84 && ny <= 95 && Math.abs(it.x - playerRef.current) < 9.5) {
            if (it.kind === 'aid') {
              setScore((s) => s + 10);
            } else {
              setLives((l) => {
                if (l <= 1) {
                  setRunning(false);
                  setOver(true);
                  return 0;
                }
                return l - 1;
              });
            }
            continue;
          }
          if (ny < 102) next.push({ ...it, y: ny });
        }
        if (spawnTick % 9 === 0) {
          next.push({
            x: 8 + Math.random() * 84,
            y: -4,
            vy: 2.3 + Math.random() * 1.4,
            kind: Math.random() < 0.56 ? 'aid' : 'hazard',
          });
        }
        return next;
      });
    }, 60);
    return () => clearInterval(id);
  }, [running, over]);

  useEffect(() => {
    if (over) onHighScore(score);
  }, [over, score, onHighScore]);

  const start = () => {
    setItems([]);
    setScore(0);
    setLives(3);
    setPlayerX(50);
    setOver(false);
    setRunning(true);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <div className="flex gap-2">
          <span className="rounded border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-sky-200">SCORE {score}</span>
          <span className="rounded border border-red-400/30 bg-red-500/15 px-2.5 py-1 text-red-200">LIVES {'❤️'.repeat(lives)}</span>
        </div>
        <span className="text-slate-400">Catch {aidEmoji} · Dodge {hazardEmoji}</span>
      </div>

      <div
        className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-400/25 bg-gradient-to-b from-[#071124] to-[#0a1a33] select-none touch-none"
        onPointerMove={(e) => {
          if (!running) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const pct = ((e.clientX - rect.left) / rect.width) * 100;
          setPlayerX(Math.max(6, Math.min(94, pct)));
        }}
      >
        {!running && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/65 backdrop-blur-sm p-4 text-center">
            {over ? (
              <>
                <Trophy className="h-10 w-10 text-amber-300" />
                <p className="mt-2 font-display text-xl font-bold text-white">Game Over — Score: {score}</p>
              </>
            ) : (
              <p className="text-sm font-semibold text-white">Move Rescue Unit left/right to catch {aidEmoji} & dodge {hazardEmoji}</p>
            )}
            <button onClick={start} className="btn-primary mt-4 text-xs">
              <RotateCcw className="h-4 w-4" /> {over ? 'Play Again' : 'Start Reflex Drill'}
            </button>
          </div>
        )}

        {items.map((it, idx) => (
          <div
            key={idx}
            className="pointer-events-none absolute text-xl -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${it.x}%`, top: `${it.y}%` }}
          >
            {it.kind === 'aid' ? aidEmoji : hazardEmoji}
          </div>
        ))}

        {/* Player rescue unit */}
        <div
          className="pointer-events-none absolute bottom-3 -translate-x-1/2 rounded-lg border border-sky-300 bg-sky-600/80 px-2.5 py-1 text-xl shadow-lg"
          style={{ left: `${playerX}%` }}
        >
          🚑
        </div>
      </div>

      {/* On-screen mobile steering */}
      <div className="flex justify-center gap-3">
        <button onClick={() => setPlayerX((x) => Math.max(6, x - 12))} className="btn-secondary px-6 py-2 text-xs">← Left</button>
        <button onClick={() => setPlayerX((x) => Math.min(94, x + 12))} className="btn-secondary px-6 py-2 text-xs">Right →</button>
      </div>
    </div>
  );
};
