import React, { useEffect, useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { apiFetch, downloadReport } from '../lib/api';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { useLanguage } from '../lib/i18n';
import type { AnalyticsSummary } from '../types';

export const AnalyticsPage: React.FC = () => {
  const { t } = useLanguage();
  const [data, setData] = useState<AnalyticsSummary | null>(null);
  const [exportErr, setExportErr] = useState('');

  useEffect(() => {
    apiFetch<AnalyticsSummary>('/api/analytics/summary')
      .then(setData)
      .catch(() => setData(null));
  }, []);

  const handleExport = async (kind: 'csv' | 'pdf') => {
    setExportErr('');
    try {
      await downloadReport(kind);
    } catch (err) {
      setExportErr(err instanceof Error ? err.message : 'Export failed.');
    }
  };

  if (!data) {
    return <div className="glass-card p-8 text-center text-sm text-cyan-200">Loading analytics dashboard…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-white">{t.analytics.title}</h1>
            <SimulatedBadge label={t.simulatedEnv} />
          </div>
          <p className="mt-1 text-xs text-slate-300">
            {t.analytics.subtitle}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleExport('csv')} className="btn-secondary text-xs">
            <FileSpreadsheet className="h-4 w-4 text-emerald-300" /> {t.analytics.exportCsv}
          </button>
          <button onClick={() => handleExport('pdf')} className="btn-primary text-xs">
            <FileText className="h-4 w-4" /> {t.analytics.exportPdf} <Download className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {exportErr && (
        <div className="rounded-xl border border-red-400/40 bg-red-500/15 px-4 py-2 text-xs text-red-200">{exportErr}</div>
      )}

      {/* Top Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Mission Completion Rate', val: `${data.totals.mission_completion_rate}%`, sub: `${data.totals.missions} total missions` },
          { label: 'Average XR Score', val: `${data.totals.avg_training_score}`, sub: `${data.totals.training_sessions} completed drills` },
          { label: 'Facility Utilization', val: `${data.totals.facility_utilization_pct}%`, sub: 'Beds occupied (sim)' },
          { label: 'Ambulance Utilization', val: `${data.totals.ambulance_utilization_pct}%`, sub: 'Units dispatched (sim)' },
        ].map((k) => (
          <div key={k.label} className="glass-card p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200/75">{k.label}</p>
            <p className="mt-2 font-display text-3xl font-bold text-cyan-300">{k.val}</p>
            <p className="mt-1 text-xs text-slate-400">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="glass-card p-5">
          <h3 className="mb-4 font-display text-base font-bold text-white">Triage Category Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data.triage_distribution} dataKey="count" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                  {data.triage_distribution.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="mb-4 font-display text-base font-bold text-white">Rescue Team Missions Completed</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.team_performance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
                <XAxis dataKey="code" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                <Tooltip contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="completed" fill="#22d3ee" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="mb-4 font-display text-base font-bold text-white">XR Training Scores by Scenario</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.training_by_scenario}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="avgScore" name="Avg Score" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="avgAccuracy" name="Triage Accuracy %" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5">
          <h3 className="mb-4 font-display text-base font-bold text-white">Resource Utilization Snapshot</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.resource_utilization}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e3a8a" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ background: '#071229', border: '1px solid #38bdf8', borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="used" name="Deployed / Used" stackId="a" fill="#f97316" />
                <Bar dataKey="available" name="Available" stackId="a" fill="#22c55e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
