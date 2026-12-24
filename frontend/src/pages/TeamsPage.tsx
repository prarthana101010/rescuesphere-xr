import React, { useCallback, useEffect, useState } from 'react';
import { MessageSquare, Plus, Radio, Send, Target, Users } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { collabSocket } from '../lib/ws';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { Modal } from '../components/Modal';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { formatRelativeTime } from '../lib/utils';
import type { CommMessage, RescueMission, RescueTeam } from '../types';

const AVAIL_BADGE: Record<string, string> = {
  available: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  deployed: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  standby: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/40',
  off_duty: 'bg-slate-600/30 text-slate-300 border-slate-400/30',
};

export const TeamsPage: React.FC = () => {
  const { hasRole } = useAuth();
  const { t } = useLanguage();
  const canManage = hasRole('admin', 'coordinator');
  const canProgress = hasRole('admin', 'coordinator', 'rescue_member');

  const [teams, setTeams] = useState<RescueTeam[]>([]);
  const [missions, setMissions] = useState<RescueMission[]>([]);
  const [messages, setMessages] = useState<CommMessage[]>([]);
  const [channel, setChannel] = useState('global-command');
  const [msgText, setMsgText] = useState('');
  const [msgPriority, setMsgPriority] = useState<'normal' | 'urgent' | 'critical'>('normal');

  const [teamModal, setTeamModal] = useState(false);
  const [missionModal, setMissionModal] = useState(false);

  const [teamForm, setTeamForm] = useState({
    name: '',
    specialty: 'Field Medical',
    leader_name: '',
    contact_radio: 'CH-12',
    member_count: '5',
    latitude: '19.075',
    longitude: '72.880',
    equipment_notes: '',
  });

  const [missionForm, setMissionForm] = useState({
    title: '',
    description: '',
    priority: 'high',
    location_name: '',
    latitude: '19.072',
    longitude: '72.878',
    team_id: '',
  });

  const load = useCallback(async () => {
    try {
      const [tm, ms, cm] = await Promise.all([
        apiFetch<RescueTeam[]>('/api/teams'),
        apiFetch<RescueMission[]>('/api/teams/missions'),
        apiFetch<CommMessage[]>(`/api/teams/messages?channel=${encodeURIComponent(channel)}`),
      ]);
      setTeams(tm);
      setMissions(ms);
      setMessages(cm);
    } catch {
      // handled gracefully
    }
  }, [channel]);

  useEffect(() => {
    load();
    return collabSocket.subscribe((evt) => {
      if (evt.event.startsWith('mission') || evt.event === 'team_updated' || evt.event === 'message_created') {
        load();
      }
    });
  }, [load]);

  const handleCreateTeam = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/teams', {
      method: 'POST',
      body: JSON.stringify({
        ...teamForm,
        member_count: parseInt(teamForm.member_count, 10) || 4,
        latitude: parseFloat(teamForm.latitude),
        longitude: parseFloat(teamForm.longitude),
        members_json: [{ name: teamForm.leader_name, role: 'Team Lead' }],
      }),
    });
    setTeamModal(false);
    load();
  };

  const handleCreateMission = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/teams/missions', {
      method: 'POST',
      body: JSON.stringify({
        ...missionForm,
        latitude: parseFloat(missionForm.latitude),
        longitude: parseFloat(missionForm.longitude),
        team_id: missionForm.team_id ? parseInt(missionForm.team_id, 10) : null,
      }),
    });
    setMissionModal(false);
    load();
  };

  const handleMissionUpdate = async (id: number, status: RescueMission['status'], progress: number) => {
    await apiFetch(`/api/teams/missions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, progress_percent: progress }),
    });
    load();
  };

  const handleSendMsg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    await apiFetch('/api/teams/messages', {
      method: 'POST',
      body: JSON.stringify({ channel, message: msgText, priority: msgPriority }),
    });
    setMsgText('');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.teams.title}</h1>
            <SimulatedBadge label={t.collabLive} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.teams.subtitle}
          </p>
        </div>
        {canManage && (
          <div className="flex gap-2">
            <button onClick={() => setTeamModal(true)} className="btn-secondary text-xs"><Plus className="h-4 w-4" /> {t.teams.registerTeam}</button>
            <button onClick={() => setMissionModal(true)} className="btn-primary text-xs"><Target className="h-4 w-4" /> {t.teams.assignMission}</button>
          </div>
        )}
      </div>

      {/* Rescue Teams Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {teams.map((t) => (
          <div key={t.id} className="glass-card p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-cyan-300">{t.code} · Radio {t.contact_radio}</span>
                <h3 className="font-display text-base font-bold text-white">{t.name}</h3>
                <p className="text-xs text-slate-300">{t.specialty}</p>
              </div>
              <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${AVAIL_BADGE[t.availability] || ''}`}>
                {t.availability.replace('_', ' ')}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-300">
              <span>Lead: <strong className="text-white">{t.leader_name}</strong></span>
              <span>Crew: <strong className="text-white">{t.member_count}</strong></span>
              <span>Done: <strong className="text-emerald-300">{t.missions_completed}</strong></span>
            </div>
            {t.equipment_notes && <p className="mt-2 text-[11px] text-slate-400">{t.equipment_notes}</p>}
            {t.members_json.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.members_json.map((m, idx) => (
                  <span key={idx} className="rounded-lg border border-blue-400/20 bg-navy-950/60 px-2 py-0.5 text-[10px] text-cyan-100">
                    {m.name} ({m.role})
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Missions + Live Emergency Comms */}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.9fr]">
        <div className="glass-card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-white">
            <Users className="h-5 w-5 text-cyan-300" /> {t.teams.activeMissions}
          </h2>
          <div className="space-y-3">
            {missions.map((m) => {
              const teamName = teams.find((t) => t.id === m.team_id)?.name || 'Unassigned';
              return (
                <div key={m.id} className="rounded-2xl border border-blue-400/20 bg-navy-950/65 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-cyan-300">{m.code} · {m.priority.toUpperCase()} PRIORITY · {teamName}</span>
                      <h4 className="text-sm font-bold text-white">{m.title}</h4>
                      <p className="text-xs text-slate-400">{m.location_name}</p>
                    </div>
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-cyan-200">
                      {m.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-300">{m.latest_update}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-sm bg-[#0f1d35]">
                      <div
                        className={`h-full rounded-sm bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] transition-all ${
                          m.status !== 'completed' ? 'mission-bar-active' : ''
                        }`}
                        style={{ width: `${m.progress_percent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs font-bold text-sky-300">{m.progress_percent}%</span>
                  </div>
                  {canProgress && m.status !== 'completed' && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        onClick={() => handleMissionUpdate(m.id, 'en_route', Math.max(m.progress_percent, 35))}
                        className="rounded-lg border border-blue-400/30 bg-navy-800/70 px-2.5 py-1 text-[10px] text-cyan-100 hover:bg-royal-600/50"
                      >
                        Mark En Route
                      </button>
                      <button
                        onClick={() => handleMissionUpdate(m.id, 'in_progress', Math.max(m.progress_percent, 70))}
                        className="rounded-lg border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-[10px] text-amber-200 hover:bg-amber-500/25"
                      >
                        70% In Progress
                      </button>
                      <button
                        onClick={() => handleMissionUpdate(m.id, 'completed', 100)}
                        className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] text-emerald-200 hover:bg-emerald-500/25"
                      >
                        Complete Mission
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Communication Panel */}
        <div className="glass-card flex h-[560px] flex-col p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <MessageSquare className="h-4 w-4 text-cyan-300" /> {t.teams.comms}
            </h2>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="rounded-lg border border-blue-400/30 bg-navy-950 px-2.5 py-1 text-xs text-cyan-200"
            >
              <option value="global-command">CH-01 Global Command</option>
              <option value="medical-triage">CH-08 Medical Triage</option>
              <option value="sar-field">CH-02 SAR Field</option>
            </select>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-2xl border p-3 text-xs ${
                  m.priority === 'critical'
                    ? 'border-red-400/40 bg-red-950/35'
                    : m.priority === 'urgent'
                    ? 'border-amber-400/40 bg-amber-950/25'
                    : 'border-blue-400/20 bg-navy-950/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">
                    {m.sender_name}{' '}
                    <span className="font-normal text-[10px] text-cyan-300">({m.sender_role})</span>
                  </span>
                  <span className="text-[10px] text-slate-400">{formatRelativeTime(m.created_at)}</span>
                </div>
                <p className="mt-1 text-slate-200">{m.message}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMsg} className="mt-3 space-y-2 border-t border-blue-400/15 pt-3">
            <div className="flex gap-2">
              <select
                value={msgPriority}
                onChange={(e) => setMsgPriority(e.target.value as 'normal' | 'urgent' | 'critical')}
                className="rounded-xl border border-blue-400/25 bg-navy-950 px-2.5 py-2 text-xs text-slate-200"
              >
                <option value="normal">Normal</option>
                <option value="urgent">Urgent</option>
                <option value="critical">Critical</option>
              </select>
              <input
                className="input-field py-2 text-xs"
                placeholder="Broadcast field update…"
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
              />
              <button type="submit" className="btn-primary px-3 py-2" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="flex items-center gap-1 text-[10px] text-slate-400">
              <Radio className="h-3 w-3 text-emerald-400" /> Synchronized across connected clients via FastAPI WebSocket.
            </p>
          </form>
        </div>
      </div>

      {/* Team Modal */}
      <Modal open={teamModal} onClose={() => setTeamModal(false)} title="Register Rescue Team">
        <form onSubmit={handleCreateTeam} className="space-y-3">
          <input className="input-field" required placeholder="Team Name (e.g., Foxtrot Air Recon)" value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <input className="input-field" required placeholder="Specialty" value={teamForm.specialty} onChange={(e) => setTeamForm({ ...teamForm, specialty: e.target.value })} />
            <input className="input-field" required placeholder="Leader Name" value={teamForm.leader_name} onChange={(e) => setTeamForm({ ...teamForm, leader_name: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <input className="input-field" placeholder="Radio CH" value={teamForm.contact_radio} onChange={(e) => setTeamForm({ ...teamForm, contact_radio: e.target.value })} />
            <input type="number" className="input-field" placeholder="Members" value={teamForm.member_count} onChange={(e) => setTeamForm({ ...teamForm, member_count: e.target.value })} />
            <input className="input-field" placeholder="Lat" value={teamForm.latitude} onChange={(e) => setTeamForm({ ...teamForm, latitude: e.target.value })} />
          </div>
          <textarea className="input-field h-16" placeholder="Equipment notes…" value={teamForm.equipment_notes} onChange={(e) => setTeamForm({ ...teamForm, equipment_notes: e.target.value })} />
          <button type="submit" className="btn-primary w-full">Save Team</button>
        </form>
      </Modal>

      {/* Mission Modal */}
      <Modal open={missionModal} onClose={() => setMissionModal(false)} title="Assign Rescue Mission">
        <form onSubmit={handleCreateMission} className="space-y-3">
          <input className="input-field" required placeholder="Mission Title" value={missionForm.title} onChange={(e) => setMissionForm({ ...missionForm, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input-field" value={missionForm.priority} onChange={(e) => setMissionForm({ ...missionForm, priority: e.target.value })}>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select className="input-field" value={missionForm.team_id} onChange={(e) => setMissionForm({ ...missionForm, team_id: e.target.value })}>
              <option value="">Select Team…</option>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.name} ({t.availability})</option>
              ))}
            </select>
          </div>
          <input className="input-field" required placeholder="Location Name" value={missionForm.location_name} onChange={(e) => setMissionForm({ ...missionForm, location_name: e.target.value })} />
          <textarea className="input-field h-20" placeholder="Mission objectives & instructions…" value={missionForm.description} onChange={(e) => setMissionForm({ ...missionForm, description: e.target.value })} />
          <button type="submit" className="btn-primary w-full">Dispatch Mission</button>
        </form>
      </Modal>
    </div>
  );
};
