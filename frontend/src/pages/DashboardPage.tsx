import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  Ambulance,
  Bell,
  Building2,
  CloudFog,
  CloudRain,
  Droplets,
  Eye,
  Gamepad2,
  Glasses,
  LocateFixed,
  RefreshCw,
  Shield,
  Snowflake,
  Sun,
  Users,
  Wind,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { apiFetch } from '../lib/api';
import { collabSocket } from '../lib/ws';
import { useWeather } from '../lib/weather';
import { useLanguage } from '../lib/i18n';
import { StatCard } from '../components/StatCard';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { SEVERITY_STYLES, TRIAGE_META, formatRelativeTime } from '../lib/utils';
import type { DashboardOverview, TriageCategory } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { weather: wx, detectLiveWeather } = useWeather();
  const { t } = useLanguage();
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const res = await apiFetch<DashboardOverview>('/api/dashboard/overview');
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach API backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return collabSocket.subscribe(() => load());
  }, [load]);

  if (loading) {
    return <div className="glass-card p-10 text-center text-sm text-cyan-200">Loading command dashboard…</div>;
  }

  if (error || !data) {
    return (
      <div className="glass-card p-8 text-center">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-400" />
        <h2 className="mt-3 font-display text-xl font-bold text-white">Backend Connection Needed</h2>
        <p className="mt-2 text-sm text-slate-300">{error}</p>
        <p className="mt-1 text-xs text-slate-400">Ensure FastAPI and PostgreSQL are running on port 8000.</p>
        <button onClick={load} className="btn-primary mt-5"><RefreshCw className="h-4 w-4" /> Retry</button>
      </div>
    );
  }

  const triageChart = (['RED', 'YELLOW', 'GREEN', 'BLACK'] as TriageCategory[]).map((k) => ({
    name: k,
    count: data.triage_counts[k] || 0,
    color: TRIAGE_META[k].hex,
  }));

  const severityChart = [
    { name: 'Critical', count: data.severity_counts.critical, color: '#ef4444' },
    { name: 'High', count: data.severity_counts.high, color: '#f97316' },
    { name: 'Moderate', count: data.severity_counts.moderate, color: '#eab308' },
    { name: 'Low', count: data.severity_counts.low, color: '#38bdf8' },
  ];

  return (
    <div className="space-y-6">
      {/* Situation Banner */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200 border border-red-400/40">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
              {data.situation_status}
            </span>
            <SimulatedBadge label="SIMULATED DEMO FEED" />
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            {t.dashboard.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => navigate('/games')} className="btn-secondary text-xs">
            <Gamepad2 className="h-4 w-4 text-sky-300" /> {t.dashboard.trainingGames}
          </button>
          <button onClick={() => navigate('/xr-training')} className="btn-primary text-xs">
            <Glasses className="h-4 w-4" /> {t.dashboard.launchXR}
          </button>
          <button onClick={load} className="btn-secondary text-xs">
            <RefreshCw className="h-4 w-4" /> {t.dashboard.refresh}
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t.dashboard.activeIncidents}
          value={data.kpis.active_incidents}
          subtitle={`${data.kpis.total_incidents} total tracked`}
          icon={AlertTriangle}
          accent="red"
          onClick={() => navigate('/map')}
        />
        <StatCard
          title={t.dashboard.registeredVictims}
          value={data.kpis.total_victims}
          subtitle={`${data.kpis.awaiting_patients} awaiting care`}
          icon={Activity}
          accent="amber"
          onClick={() => navigate('/triage')}
        />
        <StatCard
          title={t.dashboard.rescueTeams}
          value={`${data.kpis.available_teams}/${data.kpis.total_teams}`}
          subtitle={`${data.kpis.deployed_teams} deployed · ${data.kpis.active_missions} active missions`}
          icon={Users}
          accent="cyan"
          onClick={() => navigate('/teams')}
        />
        <StatCard
          title={t.dashboard.ambulancesReady}
          value={`${data.kpis.available_ambulances}/${data.kpis.total_ambulances}`}
          subtitle={`${data.kpis.hospitals} hospitals · ${data.kpis.shelters} shelters`}
          icon={Ambulance}
          accent="green"
          onClick={() => navigate('/facilities')}
        />
      </div>

      {/* Charts + Weather Row */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Triage Category Overview */}
        <div className="glass-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-white">{t.dashboard.triageDist}</h3>
            <span className="text-[11px] text-cyan-300 cursor-pointer hover:underline" onClick={() => navigate('/triage')}>
              {t.dashboard.manage}
            </span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={triageChart}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {triageChart.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Severity Overview */}
        <div className="glass-card p-5">
          <h3 className="mb-3 font-display text-base font-bold text-white">{t.dashboard.severityOverview}</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityChart} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                <YAxis type="category" dataKey="name" stroke="#cbd5e1" fontSize={11} width={70} />
                <Tooltip
                  contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }}
                />
                <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                  {severityChart.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dynamic Temperature-Driven Meteorological Card (Storm / Rain / Sunny / Winter / Fog) */}
        {(() => {
          const modeBg =
            wx.activeMode === 'sunny'
              ? 'linear-gradient(155deg, #92400e 0%, #b45309 45%, #1c1917 100%)'
              : wx.activeMode === 'winter'
              ? 'linear-gradient(155deg, #0c4a6e 0%, #1e3a5f 50%, #091322 100%)'
              : wx.activeMode === 'fog'
              ? 'linear-gradient(155deg, #334155 0%, #1e293b 52%, #0f172a 100%)'
              : wx.activeMode === 'rain'
              ? 'linear-gradient(155deg, #1e3a5f 0%, #163052 50%, #0a1628 100%)'
              : 'linear-gradient(160deg, #1b365d 0%, #102442 52%, #081326 100%)';
          const WxIcon =
            wx.activeMode === 'sunny'
              ? Sun
              : wx.activeMode === 'winter'
              ? Snowflake
              : wx.activeMode === 'fog'
              ? CloudFog
              : CloudRain;
          return (
            <div className="overflow-hidden rounded-xl border border-slate-400/20 bg-[#08101d] shadow-2xl">
              <div className="blue-hero-card m-2 p-5" style={{ background: modeBg }}>
                {wx.activeMode === 'storm' && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-200/35 via-transparent to-transparent animate-thunder-flash" />
                )}
                {wx.activeMode === 'sunny' && (
                  <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber-300/25 blur-2xl animate-pulse" />
                )}
                {(wx.activeMode === 'storm' || wx.activeMode === 'rain') && (
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-sky-300/20 opacity-50">
                    <div
                      className="h-full w-full rounded-full animate-doppler"
                      style={{
                        background: 'conic-gradient(from 0deg, rgba(56,189,248,0.32), transparent 65deg, transparent 360deg)',
                      }}
                    />
                  </div>
                )}

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-200/90">
                      {wx.isLive ? t.dashboard.liveReading : t.dashboard.weatherAdvisory}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-bold text-white">{wx.condition}</h3>
                    <p className="text-[11px] text-slate-200/85">{wx.location}</p>
                  </div>
                  <WxIcon className="h-9 w-9 text-white drop-shadow" />
                </div>
                <div className="relative z-10 mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-mono text-4xl font-bold tracking-tight text-white">{wx.temperatureC}°C</span>
                  <button
                    onClick={detectLiveWeather}
                    className="inline-flex items-center gap-1 rounded border border-white/25 bg-black/25 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white hover:bg-black/40"
                    title="Use browser GPS with Open-Meteo for live temperature"
                  >
                    <LocateFixed className="h-3 w-3" /> {wx.isLive ? 'Live' : t.dashboard.useGps}
                  </button>
                </div>
                <div className="blue-hero-substrip relative z-10 mt-4 grid grid-cols-3 gap-2 p-2.5 text-center font-mono text-[11px]">
                  <div>
                    <Wind className="mx-auto h-3.5 w-3.5 text-sky-200" />
                    <div className="mt-1 font-bold text-white">{wx.windKmh} km/h</div>
                    <div className="text-[9px] text-slate-300">{t.dashboard.wind}</div>
                  </div>
                  <div>
                    <Droplets className="mx-auto h-3.5 w-3.5 text-sky-200" />
                    <div className="mt-1 font-bold text-white">{wx.humidityPct}%</div>
                    <div className="text-[9px] text-slate-300">{t.dashboard.humidity}</div>
                  </div>
                  <div>
                    <Eye className="mx-auto h-3.5 w-3.5 text-sky-200" />
                    <div className="mt-1 font-bold text-white">{wx.visibilityKm} km</div>
                    <div className="text-[9px] text-slate-300">{t.dashboard.visibility}</div>
                  </div>
                </div>
              </div>
              <div className="px-4 pb-3 pt-1">
                <p className="mb-1 font-mono text-[10px] text-slate-400">{wx.riskLabel}</p>
                <div className="h-14">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={wx.forecast}>
                      <XAxis dataKey="label" stroke="#94a3b8" fontSize={10} />
                      <Tooltip contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 8, fontSize: 11 }} />
                      <Area
                        type="monotone"
                        dataKey="metric"
                        stroke={wx.activeMode === 'sunny' ? '#fbbf24' : wx.activeMode === 'winter' ? '#bae6fd' : '#38bdf8'}
                        fill={wx.activeMode === 'sunny' ? '#f59e0b' : '#1d4ed8'}
                        fillOpacity={0.38}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Bottom Row: Active Incidents + Recent Alerts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Shield className="h-4 w-4 text-cyan-300" /> {t.activeSituations}
            </h3>
            <button onClick={() => navigate('/map')} className="text-xs text-cyan-300 hover:underline">
              {t.dashboard.openMap}
            </button>
          </div>
          <div className="space-y-3">
            {data.recent_incidents.map((inc) => (
              <div
                key={inc.id}
                onClick={() => navigate('/map')}
                className="cursor-pointer rounded-2xl border border-blue-400/20 bg-navy-950/60 p-3.5 transition hover:border-cyan-300/45"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-300">{inc.code} · {inc.incident_type.replace('_', ' ').toUpperCase()}</span>
                    <h4 className="text-sm font-semibold text-white">{inc.title}</h4>
                    <p className="text-xs text-slate-400">{inc.location_name} · ~{inc.affected_population} affected</p>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${SEVERITY_STYLES[inc.severity] || ''}`}>
                    {inc.severity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
              <Bell className="h-4 w-4 text-amber-300" /> {t.dashboard.recentAlerts}
            </h3>
            <button onClick={() => navigate('/alerts')} className="text-xs text-cyan-300 hover:underline">
              {t.dashboard.viewAll}
            </button>
          </div>
          <div className="space-y-3">
            {data.recent_alerts.map((alert) => (
              <div key={alert.id} className="rounded-2xl border border-blue-400/20 bg-navy-950/60 p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${SEVERITY_STYLES[alert.severity] || ''}`}>
                        {alert.severity}
                      </span>
                      {alert.is_simulated && <span className="text-[10px] font-semibold text-cyan-300">SIMULATED</span>}
                      <span className="text-[10px] text-slate-400">{formatRelativeTime(alert.created_at)}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold text-white">{alert.title}</h4>
                    <p className="mt-0.5 text-xs text-slate-300 line-clamp-2">{alert.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-xs">
            <span className="flex items-center gap-2 text-cyan-100">
              <Building2 className="h-4 w-4 text-cyan-300" />
              XR Readiness: <strong>{data.kpis.completed_sessions}</strong> completed drills (Avg Score: <strong>{data.kpis.avg_training_score}%</strong>)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
