import type { TriageCategory, UserRole } from '../types';

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: 'Administrator',
  coordinator: 'Disaster Response Coordinator',
  medical_officer: 'Medical Officer',
  rescue_member: 'Rescue Team Member',
  trainee: 'Training Participant',
};

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin: ['Full Platform Control', 'Manage Facilities & Shelters', 'Manage Incidents & Teams', 'Triage Override & Records', 'Export Reports'],
  coordinator: ['Manage Incidents', 'Assign Rescue Missions', 'Dispatch Teams & Alerts', 'View Triage Dashboard', 'Export Reports'],
  medical_officer: ['Register & Update Triage', 'Modify Triage Categories', 'View Map & Facilities', 'XR Training & Comms', 'Export Reports'],
  rescue_member: ['Update Mission Progress', 'Register Field Victims', 'Post Team Updates', 'Trigger SOS & Alerts', 'XR Training'],
  trainee: ['Launch XR Simulations', 'View Command Dashboard', 'View Map & Triage (Read-Only)', 'Send Simulated SOS', 'Comms Participation'],
};

export const TRIAGE_META: Record<
  TriageCategory,
  {
    label: string;
    short: string;
    description: string;
    badge: string;
    border: string;
    bg: string;
    dot: string;
    hex: string;
  }
> = {
  RED: {
    label: 'RED — Immediate',
    short: 'Immediate',
    description: 'Life-threatening condition requiring immediate medical intervention.',
    badge: 'bg-red-500/20 text-red-200 border-red-400/50',
    border: 'border-red-500/45',
    bg: 'from-red-950/55 to-navy-900/75',
    dot: 'bg-red-500',
    hex: '#ef4444',
  },
  YELLOW: {
    label: 'YELLOW — Delayed',
    short: 'Delayed',
    description: 'Serious injuries requiring care, stable enough for short delay.',
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
    border: 'border-amber-400/45',
    bg: 'from-amber-950/45 to-navy-900/75',
    dot: 'bg-amber-400',
    hex: '#eab308',
  },
  GREEN: {
    label: 'GREEN — Minor',
    short: 'Minor',
    description: 'Ambulatory patients with minor injuries (walking wounded).',
    badge: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
    border: 'border-emerald-400/45',
    bg: 'from-emerald-950/45 to-navy-900/75',
    dot: 'bg-emerald-400',
    hex: '#22c55e',
  },
  BLACK: {
    label: 'BLACK — Expectant / Deceased',
    short: 'Expectant',
    description: 'Deceased or expectant per applicable mass-casualty protocol (personnel-verified).',
    badge: 'bg-slate-600/35 text-slate-200 border-slate-400/45',
    border: 'border-slate-500/50',
    bg: 'from-slate-900/80 to-navy-950/85',
    dot: 'bg-slate-400',
    hex: '#64748b',
  },
};

export const SEVERITY_STYLES: Record<string, string> = {
  critical: 'bg-red-500/20 text-red-200 border-red-400/45',
  high: 'bg-orange-500/20 text-orange-200 border-orange-400/45',
  moderate: 'bg-amber-500/20 text-amber-200 border-amber-400/45',
  low: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/45',
  info: 'bg-blue-500/20 text-blue-200 border-blue-400/45',
};

export function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return new Date(iso).toLocaleDateString();
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
