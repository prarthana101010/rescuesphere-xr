import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Layers, MapPin, Plus } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { collabSocket } from '../lib/ws';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { Modal } from '../components/Modal';
import { SimulatedBadge } from '../components/SimulatedBadge';
import type { Ambulance, Facility, Incident, RescueTeam } from '../types';

const DEFAULT_CENTER: [number, number] = [19.0745, 72.881];

const INCIDENT_COLORS: Record<string, string> = {
  flood: '#38bdf8',
  earthquake: '#f59e0b',
  fire: '#ef4444',
  mass_casualty: '#a855f7',
  storm: '#06b6d4',
  hazmat: '#84cc16',
};

function makeDotIcon(color: string, label: string, pulse = false) {
  return L.divIcon({
    className: 'custom-rs-marker',
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:28px;height:28px;">
      ${pulse ? `<span class="rs-marker-pulse" style="position:absolute;inset:0;border-radius:9999px;background:${color};opacity:0.45;"></span>` : ''}
      <span style="position:relative;display:flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:9999px;background:${color};border:2px solid #f8fafc;color:#040a18;font-size:10px;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,0.5);">${label}</span>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export const MapPage: React.FC = () => {
  const { hasRole } = useAuth();
  const { t } = useLanguage();
  const mapEl = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [teams, setTeams] = useState<RescueTeam[]>([]);
  const [ambulances, setAmbulances] = useState<Ambulance[]>([]);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [selected, setSelected] = useState<{
    title: string;
    subtitle: string;
    details: string[];
    badge: string;
    metrics?: Array<{ label: string; value: string }>;
  } | null>(null);
  const [incidentFilter, setIncidentFilter] = useState<'all' | 'critical' | 'active'>('all');

  const [layers, setLayers] = useState({
    incidents: true,
    teams: true,
    ambulances: true,
    hospitals: true,
    shelters: true,
    routes: true,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    incident_type: 'flood',
    severity: 'high',
    location_name: '',
    latitude: '19.076',
    longitude: '72.879',
    radius_meters: '500',
    affected_population: '120',
    description: '',
  });

  const loadAll = async () => {
    try {
      const [inc, tm, amb, fac] = await Promise.all([
        apiFetch<Incident[]>('/api/incidents'),
        apiFetch<RescueTeam[]>('/api/teams'),
        apiFetch<Ambulance[]>('/api/ambulances'),
        apiFetch<Facility[]>('/api/facilities'),
      ]);
      setIncidents(inc);
      setTeams(tm);
      setAmbulances(amb);
      setFacilities(fac);
    } catch {
      // handled gracefully via empty arrays
    }
  };

  useEffect(() => {
    loadAll();
    return collabSocket.subscribe((evt) => {
      if (evt.event.startsWith('incident') || evt.event === 'team_updated') loadAll();
    });
  }, []);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapEl.current || mapRef.current) return;
    const map = L.map(mapEl.current, { center: DEFAULT_CENTER, zoom: 13, zoomControl: true });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);
    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Render markers & evacuation routes
  useEffect(() => {
    const group = layerGroupRef.current;
    if (!group) return;
    group.clearLayers();

    if (layers.incidents) {
      incidents
        .filter((inc) =>
          incidentFilter === 'critical'
            ? inc.severity === 'critical'
            : incidentFilter === 'active'
              ? inc.status === 'active'
              : true
        )
        .forEach((inc) => {
          const col = INCIDENT_COLORS[inc.incident_type] || '#ef4444';
          L.circle([inc.latitude, inc.longitude], {
            radius: inc.radius_meters,
            color: col,
            fillColor: col,
            fillOpacity: 0.16,
            weight: 2,
            dashArray: inc.incident_type === 'flood' ? '6 6' : undefined,
          }).addTo(group);
          const tag = inc.incident_type === 'flood' ? 'F' : inc.incident_type === 'fire' ? '🔥' : inc.incident_type === 'earthquake' ? 'E' : 'M';
          L.marker([inc.latitude, inc.longitude], { icon: makeDotIcon(col, tag, inc.severity === 'critical') })
            .addTo(group)
            .on('click', () =>
              setSelected({
                badge: `${inc.code} · ${inc.severity.toUpperCase()}`,
                title: inc.title,
                subtitle: inc.location_name,
                metrics: [
                  { label: 'Severity', value: inc.severity.toUpperCase() },
                  { label: 'Radius', value: `${inc.radius_meters} m` },
                  { label: 'Affected', value: String(inc.affected_population) },
                ],
                details: [
                  `Type: ${inc.incident_type.replace('_', ' ')}`,
                  `Status: ${inc.status}`,
                  inc.description,
                  'Source: Simulated Training Scenario',
                ],
              })
            )
            .bindTooltip(`${inc.code}: ${inc.title}`);
        });
    }

    if (layers.teams) {
      teams.forEach((t) => {
        L.marker([t.latitude, t.longitude], { icon: makeDotIcon('#22d3ee', 'T') })
          .addTo(group)
          .on('click', () =>
            setSelected({
              badge: `${t.code} · ${t.availability.toUpperCase()}`,
              title: t.name,
              subtitle: `${t.specialty} · Radio ${t.contact_radio}`,
              details: [`Lead: ${t.leader_name}`, `Members: ${t.member_count}`, `Equipment: ${t.equipment_notes}`],
            })
          )
          .bindTooltip(`Team: ${t.name}`);
      });
    }

    if (layers.ambulances) {
      ambulances.forEach((a) => {
        L.marker([a.latitude, a.longitude], { icon: makeDotIcon('#f43f5e', 'A') })
          .addTo(group)
          .on('click', () =>
            setSelected({
              badge: `${a.call_sign} · ${a.unit_type}`,
              title: `Ambulance ${a.call_sign} (${a.status})`,
              subtitle: `Destination: ${a.current_destination}`,
              details: [`Crew: ${a.assigned_crew}`, 'Tracking: Simulated Demo Coordinates'],
            })
          )
          .bindTooltip(`${a.call_sign} (${a.status})`);
      });
    }

    facilities.forEach((f) => {
      const isHosp = f.facility_type === 'hospital' || f.facility_type === 'medical_center';
      if ((isHosp && !layers.hospitals) || (!isHosp && !layers.shelters)) return;
      L.marker([f.latitude, f.longitude], { icon: makeDotIcon(isHosp ? '#10b981' : '#60a5fa', isHosp ? 'H' : 'S') })
        .addTo(group)
        .on('click', () =>
          setSelected({
            badge: `${f.code} · ${f.status.toUpperCase()}`,
            title: f.name,
            subtitle: f.address,
            details: [
              `Capacity: ${f.available_capacity}/${f.total_capacity} available`,
              isHosp ? `ICU Beds: ${f.icu_beds_available}` : 'Facility: Emergency Shelter / Relief',
              `Phone: ${f.phone}`,
              `Resources: ${f.resources_json.join(', ')}`,
            ],
          })
        )
        .bindTooltip(f.name);
    });

    if (layers.routes) {
      const routeA: L.LatLngExpression[] = [
        [19.0725, 72.8745],
        [19.0755, 72.8825],
        [19.0785, 72.8995],
      ];
      const routeB: L.LatLngExpression[] = [
        [19.0672, 72.8832],
        [19.0762, 72.8842],
        [19.0845, 72.8855],
      ];
      L.polyline(routeA, { color: '#22c55e', weight: 4, dashArray: '10 8', opacity: 0.9 })
        .addTo(group)
        .bindTooltip('Simulated Evacuation Corridor → Central High-Ground Shelter');
      L.polyline(routeB, { color: '#38bdf8', weight: 4, dashArray: '10 8', opacity: 0.9 })
        .addTo(group)
        .bindTooltip('Simulated Medical Transfer Route → Metro Bay Trauma Center');
    }
  }, [incidents, teams, ambulances, facilities, layers, incidentFilter]);

  const handleCreateIncident = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/incidents', {
      method: 'POST',
      body: JSON.stringify({
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        radius_meters: parseInt(form.radius_meters, 10) || 500,
        affected_population: parseInt(form.affected_population, 10) || 0,
        is_simulated: true,
      }),
    });
    setModalOpen(false);
    loadAll();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.map.title}</h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.map.subtitle}
          </p>
        </div>
        {hasRole('admin', 'coordinator', 'medical_officer', 'rescue_member') && (
          <button onClick={() => setModalOpen(true)} className="btn-primary text-xs">
            <Plus className="h-4 w-4" /> {t.map.registerIncident}
          </button>
        )}
      </div>

      {/* Layer Controls */}
      <div className="glass-card flex flex-wrap items-center gap-2 px-4 py-3 text-xs">
        <Layers className="mr-1 h-4 w-4 text-cyan-300" />
        {(
          [
            ['incidents', 'Hazards & Zones', '#ef4444'],
            ['teams', 'Rescue Teams (T)', '#22d3ee'],
            ['ambulances', 'Ambulances (A)', '#f43f5e'],
            ['hospitals', 'Hospitals (H)', '#10b981'],
            ['shelters', 'Shelters (S)', '#60a5fa'],
            ['routes', 'Evacuation Routes', '#22c55e'],
          ] as Array<[keyof typeof layers, string, string]>
        ).map(([key, label, dot]) => (
          <button
            key={key}
            onClick={() => setLayers((prev) => ({ ...prev, [key]: !prev[key] }))}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 transition ${layers[key]
              ? 'border-cyan-400/45 bg-cyan-500/15 text-white'
              : 'border-white/10 bg-navy-950/60 text-slate-400'
              }`}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dot }} />
            {label}
          </button>
        ))}
      </div>

      {/* Map + Details Inspector */}
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="relative h-[540px] overflow-hidden rounded-3xl border border-cyan-400/25 shadow-2xl">
          {/* Reference-inspired floating pill tabs */}
          <div className="absolute left-1/2 top-3 z-[450] flex -translate-x-1/2 gap-1 rounded-full border border-white/25 bg-navy-950/80 p-1 backdrop-blur-md shadow-xl">
            {(
              [
                ['all', t.map.recent],
                ['critical', t.map.critical],
                ['active', t.map.activeZones],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setIncidentFilter(k)}
                className={`rounded-full px-3.5 py-1 text-[11px] font-bold transition ${incidentFilter === k
                  ? 'bg-white text-royal-600 shadow'
                  : 'text-cyan-100 hover:bg-white/10'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div ref={mapEl} className="h-full w-full" />
        </div>

        <div className="glass-card flex flex-col justify-between p-5">
          {selected ? (
            <div>
              <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold text-cyan-200">
                {selected.badge}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-white">{selected.title}</h3>
              <p className="text-xs text-cyan-200/80">{selected.subtitle}</p>
              {selected.metrics && (
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl border border-blue-400/20 bg-navy-950/70 p-2.5 text-center">
                  {selected.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-xs font-bold text-cyan-300">{m.value}</div>
                      <div className="text-[10px] text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
              <ul className="mt-4 space-y-2 text-xs text-slate-200">
                {selected.details.map((line, i) => (
                  <li key={i} className="rounded-xl border border-blue-400/15 bg-navy-950/60 px-3 py-2">{line}</li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="py-10 text-center text-slate-300">
              <MapPin className="mx-auto h-9 w-9 text-cyan-300/70" />
              <p className="mt-3 text-sm font-semibold text-white">{t.map.selectMarker}</p>
              <p className="mt-1 text-xs text-slate-400">
                Click hazard zones, rescue teams, ambulances, hospitals, or shelters to inspect operational details.
              </p>
            </div>
          )}

          {/* Legend */}
          <div className="mt-6 border-t border-blue-400/15 pt-4 text-[11px] text-slate-300">
            <p className="mb-2 font-bold uppercase tracking-wider text-cyan-200">{t.map.markerLegend}</p>
            <div className="grid grid-cols-2 gap-1.5">
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Flood</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Earthquake</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-red-500" /> Fire</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-purple-500" /> MCI</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Hospital</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-blue-400" /> Shelter</span>
            </div>
          </div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Register Disaster Incident" subtitle="New markers immediately sync across connected clients via WebSockets.">
        <form onSubmit={handleCreateIncident} className="space-y-4">
          <div>
            <label className="label-text">Incident Title</label>
            <input className="input-field" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Coastal Sub-Station Flooding" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-text">Type</label>
              <select className="input-field" value={form.incident_type} onChange={(e) => setForm({ ...form, incident_type: e.target.value })}>
                <option value="flood">Flood</option>
                <option value="earthquake">Earthquake</option>
                <option value="fire">Fire</option>
                <option value="mass_casualty">Mass Casualty</option>
                <option value="storm">Storm</option>
                <option value="hazmat">Hazmat</option>
              </select>
            </div>
            <div>
              <label className="label-text">Severity</label>
              <select className="input-field" value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })}>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="moderate">Moderate</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label-text">Location Name</label>
            <input className="input-field" required value={form.location_name} onChange={(e) => setForm({ ...form, location_name: e.target.value })} placeholder="Sector 3 Quay Road" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className="label-text">Latitude</label>
              <input className="input-field" required value={form.latitude} onChange={(e) => setForm({ ...form, latitude: e.target.value })} />
            </div>
            <div>
              <label className="label-text">Longitude</label>
              <input className="input-field" required value={form.longitude} onChange={(e) => setForm({ ...form, longitude: e.target.value })} />
            </div>
            <div>
              <label className="label-text">Radius (m)</label>
              <input type="number" className="input-field" value={form.radius_meters} onChange={(e) => setForm({ ...form, radius_meters: e.target.value })} />
            </div>
            <div>
              <label className="label-text">Est. Affected</label>
              <input type="number" className="input-field" value={form.affected_population} onChange={(e) => setForm({ ...form, affected_population: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label-text">Description</label>
            <textarea className="input-field h-20" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary w-full">Save Simulated Incident</button>
        </form>
      </Modal>
    </div>
  );
};
