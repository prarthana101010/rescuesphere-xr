import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, Glasses, ShieldCheck, Trophy, Users } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { SCENARIO_VICTIMS } from '../components/xr/DisasterScene';
import { formatDuration } from '../lib/utils';
import type { TrainingScenario, TrainingSession } from '../types';

export const ScenarioDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<TrainingScenario | null>(null);
  const [sessions, setSessions] = useState<TrainingSession[]>([]);

  useEffect(() => {
    if (!slug) return;
    apiFetch<TrainingScenario>(`/api/training/scenarios/${slug}`)
      .then(async (sc) => {
        setScenario(sc);
        const logs = await apiFetch<TrainingSession[]>(`/api/training/sessions?scenario_id=${sc.id}`);
        setSessions(logs);
      })
      .catch(() => setScenario(null));
  }, [slug]);

  if (!scenario) {
    return (
      <div className="glass-card p-8 text-center text-sm text-slate-300">
        Loading scenario briefing…
        <div className="mt-4">
          <Link to="/xr-training" className="btn-secondary text-xs">Back to XR Training Center</Link>
        </div>
      </div>
    );
  }

  const victims = SCENARIO_VICTIMS[scenario.scenario_type] || [];

  return (
    <div className="space-y-6">
      <Link to="/xr-training" className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to XR Training Center
      </Link>

      <div className="glass-panel p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span
              className="inline-block rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider"
              style={{ borderColor: `${scenario.accent_color}66`, backgroundColor: `${scenario.accent_color}22`, color: scenario.accent_color }}
            >
              {scenario.difficulty} · {scenario.scenario_type.replace('_', ' ')}
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-white">{scenario.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{scenario.summary}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-cyan-200">
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> Est. {scenario.duration_minutes} minutes</span>
              <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {scenario.victim_count} simulated casualties</span>
            </div>
          </div>
          <button
            onClick={() => navigate(`/xr-training?scenario=${scenario.slug}`)}
            className="btn-primary px-6 py-3"
          >
            <Glasses className="h-4 w-4" /> Launch 3D Simulation
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" /> Training Objectives
          </h2>
          <ul className="mt-4 space-y-2.5">
            {scenario.objectives_json.map((o) => (
              <li key={o.id} className="rounded-xl border border-blue-400/20 bg-navy-950/60 px-4 py-3 text-sm text-slate-200">
                {o.label}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
              <ShieldCheck className="h-4 w-4" /> Safety & Protocol Notes
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-amber-100/90">{scenario.protocol_notes}</p>
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <Trophy className="h-5 w-5 text-amber-300" /> Scenario Leaderboard
          </h2>
          {sessions.length === 0 ? (
            <p className="mt-4 text-xs text-slate-400">No completed runs logged yet. Launch the simulation to set the benchmark!</p>
          ) : (
            <div className="mt-4 space-y-2">
              {sessions
                .slice()
                .sort((a, b) => b.score - a.score)
                .map((s, idx) => (
                  <div key={s.id} className="flex items-center justify-between rounded-xl border border-blue-400/20 bg-navy-950/60 px-4 py-2.5 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-bold text-cyan-300">#{idx + 1}</span>
                      <div>
                        <div className="font-semibold text-white">{s.trainee_name}</div>
                        <div className="text-[10px] text-slate-400 uppercase">{s.mode} · {formatDuration(s.elapsed_seconds)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-emerald-300">{s.score}/100</div>
                      <div className="text-[10px] text-slate-300">{s.triage_accuracy.toFixed(0)}% triage acc</div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-cyan-200">Casualty Preview (Tags Hidden)</h3>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {victims.map((v) => (
              <div key={v.id} className="rounded-xl border border-white/10 bg-navy-950/50 p-2.5 text-[11px]">
                <div className="font-bold text-white">{v.id} · Age {v.age}</div>
                <div className="text-slate-400 line-clamp-2">{v.injury}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
