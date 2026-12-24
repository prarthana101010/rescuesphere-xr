import React, { useState } from 'react';
import { CheckCircle2, Save, Shield, UserCircle2 } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';
import { ROLE_LABELS, ROLE_PERMISSIONS } from '../lib/utils';

export const ProfilePage: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const { t } = useLanguage();
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [badgeNumber, setBadgeNumber] = useState(user?.badge_number || '');
  const [organization, setOrganization] = useState(user?.organization || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(user?.notifications_enabled ?? true);
  const [preferredUnits, setPreferredUnits] = useState<'metric' | 'imperial'>(user?.preferred_units || 'metric');
  const [savedMsg, setSavedMsg] = useState('');

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg('');
    await apiFetch('/api/auth/me', {
      method: 'PATCH',
      body: JSON.stringify({
        full_name: fullName,
        badge_number: badgeNumber || null,
        organization: organization || null,
        phone: phone || null,
        notifications_enabled: notificationsEnabled,
        preferred_units: preferredUnits,
      }),
    });
    await refreshUser();
    setSavedMsg('Profile settings saved to PostgreSQL.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">{t.profile.title}</h1>
        <p className="mt-1 text-xs text-slate-300">{t.profile.subtitle}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <form onSubmit={handleSave} className="glass-card space-y-4 p-6">
          <div className="flex items-center gap-3 border-b border-blue-400/15 pb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-500 to-cyan-400 text-white">
              <UserCircle2 className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">{user.full_name}</h2>
              <p className="text-xs text-cyan-300">{user.email} · {ROLE_LABELS[user.role]}</p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label-text">Full Name</label>
              <input className="input-field" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div>
              <label className="label-text">Badge / ID Number</label>
              <input className="input-field" value={badgeNumber} onChange={(e) => setBadgeNumber(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label-text">Organization</label>
              <input className="input-field" value={organization} onChange={(e) => setOrganization(e.target.value)} />
            </div>
            <div>
              <label className="label-text">Contact Phone</label>
              <input className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label-text">Preferred Units</label>
              <select className="input-field" value={preferredUnits} onChange={(e) => setPreferredUnits(e.target.value as 'metric' | 'imperial')}>
                <option value="metric">Metric (°C, km/h, m)</option>
                <option value="imperial">Imperial (°F, mph, ft)</option>
              </select>
            </div>
            <label className="mt-6 flex items-center gap-2 text-xs text-slate-200">
              <input type="checkbox" checked={notificationsEnabled} onChange={(e) => setNotificationsEnabled(e.target.checked)} />
              Receive Emergency Alert Notifications
            </label>
          </div>

          {savedMsg && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 text-xs text-emerald-100">
              <CheckCircle2 className="h-4 w-4" /> {savedMsg}
            </div>
          )}

          <button type="submit" className="btn-primary">
            <Save className="h-4 w-4" /> {t.profile.saveChanges}
          </button>
        </form>

        <div className="glass-card p-6">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-white">
            <Shield className="h-5 w-5 text-cyan-300" /> {t.profile.assignedPermissions}
          </h3>
          <p className="mt-1 text-xs text-cyan-200">{ROLE_LABELS[user.role]}</p>
          <ul className="mt-4 space-y-2">
            {ROLE_PERMISSIONS[user.role].map((perm) => (
              <li key={perm} className="flex items-center gap-2 rounded-xl border border-blue-400/15 bg-navy-950/60 px-3 py-2 text-xs text-slate-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                {perm}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
