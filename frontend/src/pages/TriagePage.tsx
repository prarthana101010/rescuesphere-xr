import React, { useCallback, useEffect, useState } from 'react';
import { HeartPulse, Plus, Search } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { collabSocket } from '../lib/ws';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { Modal } from '../components/Modal';
import { TriageDisclaimer } from '../components/TriageDisclaimer';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { TRIAGE_META } from '../lib/utils';
import type { Patient, TriageCategory } from '../types';

const CATEGORIES: TriageCategory[] = ['RED', 'YELLOW', 'GREEN', 'BLACK'];

export const TriagePage: React.FC = () => {
  const { hasRole } = useAuth();
  const { t } = useLanguage();
  const canEdit = hasRole('admin', 'coordinator', 'medical_officer', 'rescue_member');

  const [patients, setPatients] = useState<Patient[]>([]);
  const [filterCat, setFilterCat] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    full_name: '',
    age: '32',
    gender: 'unspecified',
    injury_summary: '',
    respiratory_rate: '22',
    heart_rate: '104',
    blood_pressure: '110/70',
    spo2: '95',
    capillary_refill_sec: '1.8',
    mental_status: 'alert',
    can_walk: false,
    medical_observations: '',
    triage_category: 'YELLOW' as TriageCategory,
    location_label: 'Staging Zone A',
  });

  const load = useCallback(async () => {
    try {
      const qs = search ? `?search=${encodeURIComponent(search)}` : '';
      const res = await apiFetch<Patient[]>(`/api/patients${qs}`);
      setPatients(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch patient records.');
    }
  }, [search]);

  useEffect(() => {
    load();
    return collabSocket.subscribe((evt) => {
      if (evt.event.startsWith('patient')) load();
    });
  }, [load]);

  const counts = CATEGORIES.reduce((acc, c) => {
    acc[c] = patients.filter((p) => p.triage_category === c).length;
    return acc;
  }, {} as Record<TriageCategory, number>);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await apiFetch('/api/patients', {
        method: 'POST',
        body: JSON.stringify({
          full_name: form.full_name,
          age: parseInt(form.age, 10),
          gender: form.gender,
          injury_summary: form.injury_summary,
          respiratory_rate: form.respiratory_rate ? parseInt(form.respiratory_rate, 10) : null,
          heart_rate: form.heart_rate ? parseInt(form.heart_rate, 10) : null,
          blood_pressure: form.blood_pressure || null,
          spo2: form.spo2 ? parseInt(form.spo2, 10) : null,
          capillary_refill_sec: form.capillary_refill_sec ? parseFloat(form.capillary_refill_sec) : null,
          mental_status: form.mental_status,
          can_walk: form.can_walk,
          medical_observations: form.medical_observations,
          triage_category: form.triage_category,
          location_label: form.location_label,
          is_simulated: true,
        }),
      });
      setModalOpen(false);
      setForm({ ...form, full_name: '', injury_summary: '', medical_observations: '' });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not register victim.');
    }
  };

  const handleStatusUpdate = async (id: number, status: Patient['status']) => {
    try {
      await apiFetch(`/api/patients/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Permission denied.');
    }
  };

  const handleCategoryChange = async (id: number, triage_category: TriageCategory) => {
    try {
      await apiFetch(`/api/patients/${id}`, { method: 'PATCH', body: JSON.stringify({ triage_category }) });
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Permission denied.');
    }
  };

  const visibleCategories = filterCat === 'ALL' ? CATEGORIES : [filterCat as TriageCategory];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.triage.title}</h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.triage.subtitle}
          </p>
        </div>
        {canEdit && (
          <button onClick={() => setModalOpen(true)} className="btn-primary text-xs">
            <Plus className="h-4 w-4" /> {t.triage.registerVictim}
          </button>
        )}
      </div>

      <TriageDisclaimer />

      {error && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-2.5 text-xs text-red-200">{error}</div>
      )}

      {/* Color-Coded Summary Cards / Filter Buttons */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat) => {
          const m = TRIAGE_META[cat];
          const active = filterCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilterCat(active ? 'ALL' : cat)}
              className={`rounded-2xl border bg-gradient-to-br p-4 text-left transition ${m.bg} ${m.border} ${
                active ? 'ring-2 ring-cyan-300' : 'hover:brightness-110'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold text-white">
                  <span className={`h-3 w-3 rounded-full ${m.dot}`} />
                  {m.label}
                </span>
                <span className="font-display text-2xl font-bold text-white">{counts[cat]}</span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-200/85">{m.description}</p>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Bar */}
      <div className="glass-card flex flex-wrap items-center gap-3 px-4 py-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            className="input-field pl-9"
            placeholder={t.triage.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          onClick={() => setFilterCat('ALL')}
          className={`rounded-xl px-3 py-2 text-xs font-semibold ${
            filterCat === 'ALL' ? 'bg-royal-600 text-white' : 'bg-navy-950/60 text-slate-300'
          }`}
        >
          {t.triage.showAll} ({patients.length})
        </button>
      </div>

      {/* Separate Categorized Sections */}
      <div className="space-y-5">
        {visibleCategories.map((cat) => {
          const list = patients.filter((p) => p.triage_category === cat);
          const meta = TRIAGE_META[cat];
          return (
            <section key={cat} className={`rounded-3xl border bg-gradient-to-br p-5 ${meta.bg} ${meta.border}`}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
                  <span className={`h-3.5 w-3.5 rounded-full ${meta.dot}`} />
                  {meta.label}
                </h2>
                <span className={`rounded-full border px-3 py-0.5 text-xs font-bold ${meta.badge}`}>
                  {list.length} {list.length === 1 ? 'Patient' : 'Patients'}
                </span>
              </div>

              {list.length === 0 ? (
                <p className="rounded-xl border border-white/10 bg-navy-950/40 px-4 py-5 text-center text-xs text-slate-300">
                  No patients currently assigned to {cat}.
                </p>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  {list.map((p) => (
                    <div key={p.id} className="rounded-2xl border border-white/15 bg-navy-950/75 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold tracking-wider text-cyan-300">
                            {p.patient_code} · Age {p.age} · {p.location_label}
                          </span>
                          <h3 className="text-base font-bold text-white">{p.full_name}</h3>
                        </div>
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${meta.badge}`}>
                          {p.triage_category}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-200">{p.injury_summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-cyan-100">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2 py-1">
                          <HeartPulse className="h-3 w-3 text-rose-400" /> HR {p.heart_rate ?? '—'}
                        </span>
                        <span className="rounded-lg bg-white/5 px-2 py-1">RR {p.respiratory_rate ?? '—'}/m</span>
                        <span className="rounded-lg bg-white/5 px-2 py-1">SpO₂ {p.spo2 ?? '—'}%</span>
                        <span className="rounded-lg bg-white/5 px-2 py-1">BP {p.blood_pressure || '—'}</span>
                        <span className="rounded-lg bg-white/5 px-2 py-1">AVPU: {p.mental_status}</span>
                      </div>
                      {p.medical_observations && (
                        <p className="mt-2 text-[11px] italic text-slate-300">“{p.medical_observations}”</p>
                      )}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                        <span className="text-[10px] text-slate-400">Assigned by: {p.triaged_by_name}</span>
                        {canEdit && (
                          <div className="flex flex-wrap gap-1.5">
                            <select
                              aria-label="Update triage category"
                              value={p.triage_category}
                              onChange={(e) => handleCategoryChange(p.id, e.target.value as TriageCategory)}
                              className="rounded-lg border border-blue-400/25 bg-navy-900 px-2 py-1 text-[10px] text-white"
                            >
                              {CATEGORIES.map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                            <select
                              aria-label="Update patient status"
                              value={p.status}
                              onChange={(e) => handleStatusUpdate(p.id, e.target.value as Patient['status'])}
                              className="rounded-lg border border-blue-400/25 bg-navy-900 px-2 py-1 text-[10px] text-cyan-200"
                            >
                              <option value="awaiting">Awaiting</option>
                              <option value="in_treatment">In Treatment</option>
                              <option value="transported">Transported</option>
                              <option value="stabilized">Stabilized</option>
                              <option value="deceased">Deceased</option>
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Register Victim Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Register Victim & Record Triage"
        subtitle="Triage category is strictly chosen and verified by trained personnel."
      >
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="label-text">Patient Name / Identifier</label>
              <input className="input-field" required value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Victim Name or Field Tag" />
            </div>
            <div>
              <label className="label-text">Age</label>
              <input type="number" min={0} max={130} className="input-field" required value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label-text">Injury Information</label>
            <textarea className="input-field h-16" required value={form.injury_summary} onChange={(e) => setForm({ ...form, injury_summary: e.target.value })} placeholder="Primary injuries, bleeding, burns, fractures…" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div><label className="label-text">RR (/min)</label><input type="number" className="input-field" value={form.respiratory_rate} onChange={(e) => setForm({ ...form, respiratory_rate: e.target.value })} /></div>
            <div><label className="label-text">HR (bpm)</label><input type="number" className="input-field" value={form.heart_rate} onChange={(e) => setForm({ ...form, heart_rate: e.target.value })} /></div>
            <div><label className="label-text">SpO₂ (%)</label><input type="number" className="input-field" value={form.spo2} onChange={(e) => setForm({ ...form, spo2: e.target.value })} /></div>
            <div><label className="label-text">BP</label><input className="input-field" value={form.blood_pressure} onChange={(e) => setForm({ ...form, blood_pressure: e.target.value })} /></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label-text">Mental Status</label>
              <select className="input-field" value={form.mental_status} onChange={(e) => setForm({ ...form, mental_status: e.target.value })}>
                <option value="alert">Alert</option>
                <option value="verbal">Verbal</option>
                <option value="pain">Pain Only</option>
                <option value="unresponsive">Unresponsive</option>
              </select>
            </div>
            <div>
              <label className="label-text">Location Sector</label>
              <input className="input-field" value={form.location_label} onChange={(e) => setForm({ ...form, location_label: e.target.value })} />
            </div>
            <div>
              <label className="label-text">Triage Category</label>
              <select className="input-field font-bold" value={form.triage_category} onChange={(e) => setForm({ ...form, triage_category: e.target.value as TriageCategory })}>
                <option value="RED">RED — Immediate</option>
                <option value="YELLOW">YELLOW — Delayed</option>
                <option value="GREEN">GREEN — Minor</option>
                <option value="BLACK">BLACK — Expectant</option>
              </select>
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-200">
            <input type="checkbox" checked={form.can_walk} onChange={(e) => setForm({ ...form, can_walk: e.target.checked })} />
            Patient is ambulatory (can walk unaided)
          </label>
          <div>
            <label className="label-text">Medical Observations</label>
            <textarea className="input-field h-16" value={form.medical_observations} onChange={(e) => setForm({ ...form, medical_observations: e.target.value })} placeholder="Field notes, tourniquet time, airway interventions…" />
          </div>
          <button type="submit" className="btn-primary w-full">Save Triage Record</button>
        </form>
      </Modal>
    </div>
  );
};
