import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bell, MapPin, Phone, Plus, ShieldAlert, Siren } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { collabSocket } from '../lib/ws';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { Modal } from '../components/Modal';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { SEVERITY_STYLES, formatRelativeTime } from '../lib/utils';
import type { EmergencyAlert } from '../types';

export const AlertsPage: React.FC = () => {
  const [params] = useSearchParams();
  const { hasRole } = useAuth();
  const { t } = useLanguage();
  const canTriageAlert = hasRole('admin', 'coordinator', 'medical_officer', 'rescue_member');

  const [alerts, setAlerts] = useState<EmergencyAlert[]>([]);
  const [sosModal, setSosModal] = useState(params.get('sos') === '1');
  const [geoLabel, setGeoLabel] = useState('Not requested yet');
  const [coords, setCoords] = useState<{ lat: number | null; lng: number | null }>({ lat: null, lng: null });

  const [form, setForm] = useState({
    title: 'SOS Assistance Requested (Simulated Drill)',
    message: '',
    alert_type: 'sos',
    severity: 'critical',
    location_name: 'Command Sector Demo',
    contact_number: '+1-555-0199',
  });

  const load = useCallback(async () => {
    try {
      const res = await apiFetch<EmergencyAlert[]>('/api/alerts');
      setAlerts(res);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    load();
    return collabSocket.subscribe((evt) => {
      if (evt.event.startsWith('alert')) load();
    });
  }, [load]);

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setGeoLabel('Browser geolocation unavailable — using scenario coordinates');
      setCoords({ lat: 19.076, lng: 72.8777 });
      return;
    }
    setGeoLabel('Requesting permission…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoLabel(`Shared with consent: ${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`);
      },
      () => {
        setGeoLabel('Permission denied — using fallback simulated coordinates');
        setCoords({ lat: 19.076, lng: 72.8777 });
      }
    );
  };

  const handleCreateAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/alerts', {
      method: 'POST',
      body: JSON.stringify({
        ...form,
        latitude: coords.lat,
        longitude: coords.lng,
        is_simulated: true,
      }),
    });
    setSosModal(false);
    setForm({ ...form, message: '' });
    load();
  };

  const handleStatus = async (id: number, status: EmergencyAlert['status']) => {
    await apiFetch(`/api/alerts/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.alerts.title}</h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.alerts.subtitle}
          </p>
        </div>
        <button onClick={() => setSosModal(true)} className="btn-danger px-5 py-2.5 text-xs font-bold">
          <Siren className="h-4 w-4 animate-pulse" /> {t.alerts.triggerSos}
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 text-xs text-cyan-100">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
        <p>
          <strong>Important Notice:</strong> All alerts below are clearly flagged as <strong>SIMULATED</strong> demonstration records for hackathon training.
          For real-life emergencies, always contact your local emergency services (e.g., 112 / 911).
        </p>
      </div>

      {/* Emergency Contacts */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: 'National Emergency Hotline', num: '112 / 911', note: 'Live Emergency Only' },
          { label: 'Demo Command Desk (Sim)', num: '+1-555-0100', note: 'Channel CH-01' },
          { label: 'Trauma Surge Desk (Sim)', num: '+1-555-0201', note: 'Metro Bay Hospital' },
        ].map((c) => (
          <div key={c.label} className="glass-card flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15 text-red-300 border border-red-400/30">
              <Phone className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">{c.label}</p>
              <p className="font-display text-lg font-bold text-white">{c.num}</p>
              <p className="text-[10px] text-cyan-300">{c.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Feed */}
      <div className="space-y-3">
        {alerts.map((a) => (
          <div key={a.id} className="glass-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${SEVERITY_STYLES[a.severity] || ''}`}>
                    {a.severity}
                  </span>
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                    {a.is_simulated ? 'SIMULATED ALERT' : 'VERIFIED LIVE'}
                  </span>
                  <span className="text-[10px] text-slate-400">{a.code} · {formatRelativeTime(a.created_at)}</span>
                </div>
                <h3 className="mt-2 flex items-center gap-2 font-display text-lg font-bold text-white">
                  <Bell className="h-4 w-4 text-amber-300" /> {a.title}
                </h3>
                <p className="mt-1 text-sm text-slate-200">{a.message}</p>
                <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-400">
                  <span>Location: {a.location_name}</span>
                  <span>Reported by: {a.created_by_name}</span>
                  {a.latitude != null && a.longitude != null && (
                    <span>Coords: {a.latitude.toFixed(4)}, {a.longitude.toFixed(4)}</span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="rounded-full border border-white/15 bg-navy-950/80 px-3 py-1 text-[10px] font-bold uppercase text-cyan-200">
                  Status: {a.status}
                </span>
                {canTriageAlert && (
                  <select
                    value={a.status}
                    onChange={(e) => handleStatus(a.id, e.target.value as EmergencyAlert['status'])}
                    className="rounded-lg border border-blue-400/30 bg-navy-950 px-2.5 py-1 text-xs text-white"
                  >
                    <option value="active">Active</option>
                    <option value="acknowledged">Acknowledged</option>
                    <option value="dispatched">Dispatched</option>
                    <option value="resolved">Resolved</option>
                  </select>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* SOS Modal */}
      <Modal
        open={sosModal}
        onClose={() => setSosModal(false)}
        title="Trigger Simulated Emergency SOS / Incident Alert"
        subtitle="Explicitly flagged as SIMULATED_DEMO inside PostgreSQL."
      >
        <form onSubmit={handleCreateAlert} className="space-y-4">
          <input className="input-field" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input-field" value={form.alert_type} onChange={(e) => setForm({ ...form, alert_type: e.target.value })}>
              <option value="sos">SOS Distress</option>
              <option value="flood_warning">Flood Warning</option>
              <option value="seismic">Seismic Advisory</option>
              <option value="fire">Fire Alert</option>
              <option value="medical_surge">Medical Surge</option>
              <option value="evacuation">Evacuation Notice</option>
            </select>
            <select className="input-field" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="moderate">Moderate</option>
              <option value="info">Info</option>
            </select>
          </div>
          <input className="input-field" placeholder="Location Name" value={form.location_name} onChange={(e) => setForm({ ...form, location_name: e.target.value })} />
          <textarea className="input-field h-20" required placeholder="Describe situation, victims needing aid, hazards…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <div className="flex items-center justify-between rounded-xl border border-blue-400/20 bg-navy-950/60 px-3.5 py-2.5 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300"><MapPin className="h-4 w-4 text-cyan-300" /> {geoLabel}</span>
            <button type="button" onClick={requestLocation} className="text-cyan-300 hover:underline font-semibold">
              Share GPS
            </button>
          </div>
          <button type="submit" className="btn-danger w-full">
            <Plus className="h-4 w-4" /> Broadcast Simulated Alert
          </button>
        </form>
      </Modal>
    </div>
  );
};
