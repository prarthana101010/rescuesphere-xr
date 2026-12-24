import React, { useCallback, useState } from 'react';
import {
  Activity,
  Backpack,
  Brain,
  Gamepad2,
  Grid2x2,
  HeartPulse,
  Trophy,
  Zap,
} from 'lucide-react';
import { useWeather } from '../lib/weather';
import { useLanguage } from '../lib/i18n';
import { TriageRushGame } from '../components/games/TriageRushGame';
import { EvacuationMazeGame } from '../components/games/EvacuationMazeGame';
import { FirstAidQuizGame } from '../components/games/FirstAidQuizGame';
import { GoBagPackerGame } from '../components/games/GoBagPackerGame';
import { HazardMatchGame } from '../components/games/HazardMatchGame';
import { WeatherReflexGame } from '../components/games/WeatherReflexGame';

type GameId = 'triage_rush' | 'evac_maze' | 'first_aid_quiz' | 'go_bag' | 'hazard_match' | 'weather_reflex';

const BEST_KEY = 'rescuesphere_game_bests_v1';

const GAME_CARDS: Array<{
  id: GameId;
  title: string;
  tag: string;
  desc: string;
  icon: React.FC<{ className?: string }>;
  accent: string;
}> = [
  { id: 'triage_rush', title: 'Rapid START Triage Rush', tag: '60s Drill', desc: 'Sort simulated casualties into RED / YELLOW / GREEN / BLACK fast with combo streaks.', icon: Activity, accent: 'text-red-300 border-red-400/30 bg-red-500/15' },
  { id: 'evac_maze', title: 'Storm Evacuation Maze', tag: '3 Sectors', desc: 'Rescue stranded civilians, dodge flood/fire/ice hazards, and reach the safe EXIT.', icon: Grid2x2, accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/15' },
  { id: 'first_aid_quiz', title: 'First-Aid & Safety Quiz', tag: '8 Scenarios', desc: 'Fast lifesaving quiz covering burns, bleeds, earthquakes, heatstroke, and hypothermia.', icon: HeartPulse, accent: 'text-sky-300 border-sky-400/30 bg-sky-500/15' },
  { id: 'go_bag', title: 'Go-Bag Emergency Packer', tag: '30s Rush', desc: 'Grab essential survival supplies before disaster hits while dodging unsafe decoys.', icon: Backpack, accent: 'text-amber-300 border-amber-400/30 bg-amber-500/15' },
  { id: 'hazard_match', title: 'Hazard Response Match', tag: 'Memory', desc: 'Match 6 emergency hazards with their exact lifesaving response tool or action.', icon: Brain, accent: 'text-purple-300 border-purple-400/30 bg-purple-500/15' },
  { id: 'weather_reflex', title: 'Weather Hazard Reflex', tag: 'Adaptive Arcade', desc: 'Catch aid crates & dodge live hazards matched to the active weather mode!', icon: Zap, accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/15' },
];

export const GamesPage: React.FC = () => {
  const { weather } = useWeather();
  const { t } = useLanguage();
  const [active, setActive] = useState<GameId>('triage_rush');
  const [bests, setBests] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(BEST_KEY) || '{}') as Record<string, number>;
    } catch {
      return {};
    }
  });

  const recordScore = useCallback((gameId: GameId, score: number) => {
    setBests((prev) => {
      if (score <= (prev[gameId] || 0)) return prev;
      const next = { ...prev, [gameId]: score };
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const currentMeta = GAME_CARDS.find((g) => g.id === active) || GAME_CARDS[0];

  return (
    <div className="space-y-6">
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
            INTERACTIVE READINESS ARCADE · {weather.label.toUpperCase()} ({weather.temperatureC}°C)
          </span>
          <h1 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold text-white sm:text-3xl">
            <Gamepad2 className="h-7 w-7 text-sky-300" /> {t.games.title}
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            {t.games.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-2 font-mono text-xs text-amber-200">
          <Trophy className="h-4 w-4 text-amber-300" />
          {t.games.totalBest}: {Object.values(bests).reduce((s, x) => s + x, 0)}
        </div>
      </div>

      {/* Game Selector Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GAME_CARDS.map((g) => {
          const Icon = g.icon;
          const selected = active === g.id;
          return (
            <button
              key={g.id}
              onClick={() => setActive(g.id)}
              className={`glass-card p-4 text-left transition ${
                selected ? 'border-sky-400 ring-1 ring-sky-400/40 bg-[#0d1c33]' : 'hover:border-slate-300/35'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${g.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-right font-mono text-[10px]">
                  <span className="rounded border border-slate-400/20 bg-black/30 px-2 py-0.5 text-slate-300">{t.games.items[g.id]?.tag || g.tag}</span>
                  {bests[g.id] ? <div className="mt-1 font-bold text-amber-300">{t.games.best}: {bests[g.id]}</div> : null}
                </div>
              </div>
              <h3 className="mt-3 text-sm font-bold text-white">{t.games.items[g.id]?.title || g.title}</h3>
              <p className="mt-1 text-xs text-slate-400">{t.games.items[g.id]?.desc || g.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Active Game Arena */}
      <div className="glass-panel p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-slate-400/15 pb-3">
          <h2 className="font-display text-lg font-bold text-white">{t.games.items[active]?.title || currentMeta.title}</h2>
          <span className="font-mono text-[11px] text-amber-300">
            {t.games.best}: {bests[active] || 0}
          </span>
        </div>

        {active === 'triage_rush' && <TriageRushGame onHighScore={(s) => recordScore('triage_rush', s)} />}
        {active === 'evac_maze' && <EvacuationMazeGame onHighScore={(s) => recordScore('evac_maze', s)} />}
        {active === 'first_aid_quiz' && <FirstAidQuizGame onHighScore={(s) => recordScore('first_aid_quiz', s)} />}
        {active === 'go_bag' && <GoBagPackerGame onHighScore={(s) => recordScore('go_bag', s)} />}
        {active === 'hazard_match' && <HazardMatchGame onHighScore={(s) => recordScore('hazard_match', s)} />}
        {active === 'weather_reflex' && (
          <WeatherReflexGame weatherMode={weather.activeMode} onHighScore={(s) => recordScore('weather_reflex', s)} />
        )}
      </div>
    </div>
  );
};
