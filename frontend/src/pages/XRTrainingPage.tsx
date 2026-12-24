import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Clock, Flame, Glasses, Info, Mountain, Siren, Waves } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { DisasterScene, type ScenarioType } from '../components/xr/DisasterScene';
import { TriageDisclaimer } from '../components/TriageDisclaimer';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { useLanguage } from '../lib/i18n';
import type { TrainingScenario, TrainingSession, TriageCategory } from '../types';
import { formatDuration } from '../lib/utils';

const SCENARIO_ICONS: Record<ScenarioType, React.FC<{ className?: string }>> = {
  flood: Waves,
  earthquake: Mountain,
  fire: Flame,
  mass_casualty: Siren,
};

export const XRTrainingPage: React.FC = () => {
  const [params] = useSearchParams();
  const { t } = useLanguage();
  const [scenarios, setScenarios] = useState<TrainingScenario[]>([]);
  const [active, setActive] = useState<TrainingScenario | null>(null);
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    Promise.all([
      apiFetch<TrainingScenario[]>('/api/training/scenarios'),
      apiFetch<TrainingSession[]>('/api/training/sessions'),
    ])
      .then(([sc, ses]) => {
        setScenarios(sc);
        setSessions(ses);
        const requested = params.get('scenario');
        const found = sc.find((s) => s.slug === requested) || sc[0] || null;
        setActive(found);
      })
      .catch(() => {
        // Fallback so 3D scene still demonstrates even if backend temporarily offline
        const fallback: TrainingScenario[] = [
          { id: 1, slug: 'flood-rescue', title: 'Flood Rescue Simulation', scenario_type: 'flood', difficulty: 'Intermediate', duration_minutes: 12, summary: 'Submerged district rescue & triage.', protocol_notes: '', objectives_json: [], victim_count: 4, accent_color: '#38bdf8' },
          { id: 2, slug: 'earthquake-collapse', title: 'Earthquake & Collapse Rescue', scenario_type: 'earthquake', difficulty: 'Advanced', duration_minutes: 15, summary: 'Structural collapse extraction.', protocol_notes: '', objectives_json: [], victim_count: 4, accent_color: '#f59e0b' },
          { id: 3, slug: 'fire-evacuation', title: 'Fire Emergency Evacuation', scenario_type: 'fire', difficulty: 'Intermediate', duration_minutes: 10, summary: 'Smoke corridor & burn triage.', protocol_notes: '', objectives_json: [], victim_count: 4, accent_color: '#ef4444' },
          { id: 4, slug: 'mass-casualty', title: 'Mass-Casualty Incident (MCI)', scenario_type: 'mass_casualty', difficulty: 'Expert', duration_minutes: 18, summary: 'Six-victim expressway START triage.', protocol_notes: '', objectives_json: [], victim_count: 6, accent_color: '#a855f7' },
        ];
        setScenarios(fallback);
        setActive(fallback[0]);
      });
  }, [params]);

  const handleComplete = async (result: {
    mode: 'desktop_3d' | 'webxr_vr';
    score: number;
    elapsedSeconds: number;
    triageAccuracy: number;
    completedObjectives: string[];
    triageResults: Array<{ victimId: string; chosen: TriageCategory; expected: TriageCategory; correct: boolean }>;
  }) => {
    if (!active) return;
    try {
      const saved = await apiFetch<TrainingSession>('/api/training/sessions', {
        method: 'POST',
        body: JSON.stringify({
          scenario_id: active.id,
          mode: result.mode,
          score: result.score,
          max_score: 100,
          elapsed_seconds: result.elapsedSeconds,
          triage_accuracy: result.triageAccuracy,
          completed_objectives_json: result.completedObjectives,
          triage_results_json: result.triageResults,
        }),
      });
      setSessions((prev) => [saved, ...prev]);
      setStatusMsg(`Training report saved to PostgreSQL (Score: ${saved.score}/100).`);
    } catch {
      setStatusMsg('Completed locally — sign in with backend running to persist scores to PostgreSQL.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              <Glasses className="h-6 w-6 text-cyan-300" />
              {t.xr.title}
            </h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.xr.subtitle}
          </p>
        </div>
      </div>

      {/* Simple 3-Step "How It Works" Guide */}
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { step: '1', title: 'Check Every Injured Person', desc: 'Click any glowing person in the 3D scene (or tap their ID button) to read their symptoms and assign RED / YELLOW / GREEN / BLACK.' },
          { step: '2', title: 'Confirm the Green Safe Exit', desc: 'Look for the bright green SAFE EXIT gate at the edge of the scene and click it so people can evacuate safely.' },
          { step: '3', title: 'Call the Blue Radio Tower', desc: 'Click the blue RADIO BEACON to alert your team, then tap "Save My Score" to see how you did!' },
        ].map((g) => (
          <div key={g.step} className="glass-card flex items-start gap-3 p-4">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#a64720] text-xs font-bold text-white">
              {g.step}
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#2a1c12]">{g.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5c4333]">{g.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Scenario Selector Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {scenarios.map((sc) => {
          const Icon = SCENARIO_ICONS[sc.scenario_type] || Waves;
          const isSelected = active?.slug === sc.slug;
          return (
            <div
              key={sc.slug}
              onClick={() => { setActive(sc); setStatusMsg(''); }}
              className={`glass-card cursor-pointer p-4 transition-all ${
                isSelected ? 'border-cyan-300 ring-2 ring-cyan-400/40' : 'hover:border-blue-300/45'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${sc.accent_color}28`, color: sc.accent_color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-100">
                  {sc.difficulty}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-white">{sc.title}</h3>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-300">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {sc.duration_minutes}m · {sc.victim_count} victims</span>
                <Link
                  to={`/scenarios/${sc.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                >
                  <Info className="h-3 w-3" /> Briefing
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <TriageDisclaimer compact />

      {statusMsg && (
        <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2.5 text-xs text-emerald-100">
          {statusMsg}
        </div>
      )}

      {/* Live 3D XR Canvas */}
      {active && (
        <DisasterScene
          scenarioType={active.scenario_type}
          scenarioTitle={active.title}
          onComplete={handleComplete}
        />
      )}

      {/* Recent Training Results */}
      {sessions.length > 0 && (
        <div className="glass-card p-5">
          <h3 className="mb-3 font-display text-base font-bold text-white">Recent Training Performance Logs</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-blue-400/20 text-[10px] uppercase tracking-wider text-cyan-200/80">
                <tr>
                  <th className="py-2 pr-4">Trainee</th>
                  <th className="py-2 pr-4">Mode</th>
                  <th className="py-2 pr-4">Score</th>
                  <th className="py-2 pr-4">Triage Accuracy</th>
                  <th className="py-2 pr-4">Elapsed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                {sessions.slice(0, 8).map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 pr-4 font-semibold text-white">{s.trainee_name}</td>
                    <td className="py-2.5 pr-4 uppercase text-[10px] text-cyan-300">{s.mode}</td>
                    <td className="py-2.5 pr-4 font-bold text-emerald-300">{s.score}/{s.max_score}</td>
                    <td className="py-2.5 pr-4">{s.triage_accuracy.toFixed(1)}%</td>
                    <td className="py-2.5 pr-4 font-mono">{formatDuration(s.elapsed_seconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
