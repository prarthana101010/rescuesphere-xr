import React, { useCallback, useEffect, useState } from 'react';
import { Building2, ExternalLink, Hospital, MapPin, Phone, Plus, Trash2 } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { Modal } from '../components/Modal';
import { SimulatedBadge } from '../components/SimulatedBadge';
import type { Facility } from '../types';

export const FacilitiesPage: React.FC = () => {
  const { hasRole } = useAuth();
  const { t } = useLanguage();
  const isAdmin = hasRole('admin');
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [typeFilter, setTypeFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: '',
    facility_type: 'hospital',
    address: '',
    phone: '+1-555-0400',
    latitude: '19.080',
    longitude: '72.888',
    total_capacity: '150',
    available_capacity: '45',
    icu_beds_available: '6',
    resources: 'ER Bay, Oxygen, Backup Generator',
  });

  const load = useCallback(async () => {
    try {
      const qs = typeFilter === 'all' ? '' : `?facility_type=${typeFilter}`;
      const res = await apiFetch<Facility[]>(`/api/facilities${qs}`);
      setFacilities(res);
    } catch {
      // ignore
    }
  }, [typeFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/facilities', {
      method: 'POST',
      body: JSON.stringify({
        name: form.name,
        facility_type: form.facility_type,
        address: form.address,
        phone: form.phone,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        total_capacity: parseInt(form.total_capacity, 10) || 100,
        available_capacity: parseInt(form.available_capacity, 10) || 30,
        icu_beds_available: parseInt(form.icu_beds_available, 10) || 0,
        resources_json: form.resources.split(',').map((s) => s.trim()).filter(Boolean),
        status: 'operational',
        is_simulated: true,
      }),
    });
    setModalOpen(false);
    load();
  };

  const handleDelete = async (id: number) => {
    await apiFetch(`/api/facilities/${id}`, { method: 'DELETE' });
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.facilities.title}</h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.facilities.subtitle}
          </p>
        </div>
        {isAdmin && (
          <button onClick={() => setModalOpen(true)} className="btn-primary text-xs">
            <Plus className="h-4 w-4" /> {t.facilities.addFacility}
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          ['all', t.facilities.all],
          ['hospital', t.facilities.hospitals],
          ['medical_center', t.facilities.medicalCenters],
          ['shelter', t.facilities.shelters],
          ['relief_center', t.facilities.reliefCenters],
        ].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setTypeFilter(k)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              typeFilter === k
                ? 'border-cyan-400 bg-royal-600/70 text-white'
                : 'border-blue-400/20 bg-navy-900/60 text-slate-300 hover:border-cyan-300/40'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {facilities.map((f) => {
          const isHosp = f.facility_type === 'hospital' || f.facility_type === 'medical_center';
          const pct = Math.round((f.available_capacity / Math.max(f.total_capacity, 1)) * 100);
          return (
            <div key={f.id} className="glass-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isHosp
                        ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                        : 'border-blue-400/35 bg-blue-500/15 text-blue-300'
                    }`}
                  >
                    {isHosp ? <Hospital className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                      {f.code} · {f.facility_type.replace('_', ' ')}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">{f.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3 w-3" /> {f.address}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-200">
                  {f.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-blue-400/15 bg-navy-950/60 p-2">
                  <div className="font-bold text-white">{f.available_capacity}/{f.total_capacity}</div>
                  <div className="text-[10px] text-slate-400">Available ({pct}%)</div>
                </div>
                <div className="rounded-xl border border-blue-400/15 bg-navy-950/60 p-2">
                  <div className="font-bold text-cyan-300">{isHosp ? f.icu_beds_available : 'N/A'}</div>
                  <div className="text-[10px] text-slate-400">ICU Beds</div>
                </div>
                <div className="rounded-xl border border-blue-400/15 bg-navy-950/60 p-2">
                  <div className="flex items-center justify-center gap-1 font-bold text-white">
                    <Phone className="h-3 w-3 text-cyan-300" />
                    <span className="truncate text-[10px]">{f.phone}</span>
                  </div>
                  <div className="text-[10px] text-slate-400">Contact</div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {f.resources_json.map((r) => (
                  <span key={r} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-cyan-100">
                    {r}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-blue-400/15 pt-3">
                <a
                  href={`https://www.openstreetmap.org/directions?to=${f.latitude}%2C${f.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:underline"
                >
                  {t.facilities.openDirections} <ExternalLink className="h-3 w-3" />
                </a>
                {isAdmin && (
                  <button onClick={() => handleDelete(f.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/20 hover:text-red-300" title="Delete facility">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Hospital / Emergency Shelter">
        <form onSubmit={handleAdd} className="space-y-3">
          <input className="input-field" required placeholder="Facility Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input-field" value={form.facility_type} onChange={(e) => setForm({ ...form, facility_type: e.target.value })}>
              <option value="hospital">Hospital</option>
              <option value="medical_center">Medical Center</option>
              <option value="shelter">Emergency Shelter</option>
              <option value="relief_center">Relief Center</option>
            </select>
            <input className="input-field" required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <input className="input-field" required placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <div className="grid grid-cols-3 gap-3">
            <input type="number" className="input-field" placeholder="Total Cap" value={form.total_capacity} onChange={(e) => setForm({ ...form, total_capacity: e.target.value })} />
            <input type="number" className="input-field" placeholder="Available" value={form.available_capacity} onChange={(e) => setForm({ ...form, available_capacity: e.target.value })} />
            <input type="number" className="input-field" placeholder="ICU Beds" value={form.icu_beds_available} onChange={(e) => setForm({ ...form, icu_beds_available: e.target.value })} />
          </div>
          <input className="input-field" placeholder="Resources (comma-separated)" value={form.resources} onChange={(e) => setForm({ ...form, resources: e.target.value })} />
          <button type="submit" className="btn-primary w-full">Save Facility Record</button>
        </form>
      </Modal>
    </div>
  );
};
