import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';
import { Logo } from '../components/Logo';
import { useAuth } from '../lib/auth';
import { ROLE_LABELS } from '../lib/utils';
import type { UserRole } from '../types';

const DEMO_ACCOUNTS: Array<{ label: string; email: string; pass: string; role: UserRole }> = [
  { label: 'Administrator', email: 'admin@rescuesphere.xr', pass: 'RescueAdmin2026!', role: 'admin' },
  { label: 'Coordinator', email: 'coordinator@rescuesphere.xr', pass: 'CoordDemo2026!', role: 'coordinator' },
  { label: 'Medical Officer', email: 'medical@rescuesphere.xr', pass: 'MedDemo2026!', role: 'medical_officer' },
  { label: 'Rescue Member', email: 'rescue@rescuesphere.xr', pass: 'TeamDemo2026!', role: 'rescue_member' },
  { label: 'Trainee', email: 'trainee@rescuesphere.xr', pass: 'TrainDemo2026!', role: 'trainee' },
];

export const AuthPage: React.FC = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/dashboard';

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('trainee');
  const [badgeNumber, setBadgeNumber] = useState('');
  const [organization, setOrganization] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({
          full_name: fullName,
          email,
          password,
          role,
          badge_number: badgeNumber || undefined,
          organization: organization || undefined,
        });
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const quickLogin = async (acct: (typeof DEMO_ACCOUNTS)[number]) => {
    setMode('login');
    setEmail(acct.email);
    setPassword(acct.pass);
    setError('');
    setSubmitting(true);
    try {
      await login(acct.email, acct.pass);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Quick sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[1.05fr_1fr]">
        {/* Left brand panel */}
        <div className="glass-panel flex flex-col justify-between p-8">
          <div>
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-cyan-200 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
            </Link>
            <div className="mt-6">
              <Logo />
            </div>
            <h1 className="mt-8 font-display text-3xl font-bold text-white">
              Unified Disaster Command Access
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Sign in with role-based JWT authentication backed by PostgreSQL. Each role exposes appropriate
              operational permissions across triage, rescue dispatch, facilities administration, and XR training.
            </p>
          </div>

          <div className="mt-8">
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              <ShieldCheck className="h-4 w-4" /> One-Click Demo Sign In (All 5 Roles)
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((acct) => (
                <button
                  key={acct.email}
                  type="button"
                  disabled={submitting}
                  onClick={() => quickLogin(acct)}
                  className="rounded-xl border border-blue-400/25 bg-navy-950/65 px-3 py-2 text-left transition hover:border-cyan-300/60 hover:bg-navy-800/80 disabled:opacity-50"
                >
                  <div className="text-xs font-bold text-white">{acct.label}</div>
                  <div className="truncate text-[10px] text-cyan-200/80">{acct.email}</div>
                  <div className="truncate text-[9px] text-slate-400">Pass: {acct.pass}</div>
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={submitting}
              onClick={() => quickLogin(DEMO_ACCOUNTS[4])}
              className="btn-secondary mt-3 w-full py-2.5 text-xs border-cyan-400/40 text-cyan-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              Continue Instantly as Guest Trainee
            </button>
          </div>
        </div>

        {/* Right Auth Form */}
        <div className="glass-panel p-8">
          <div className="mb-6 flex rounded-2xl border border-blue-400/25 bg-navy-950/70 p-1">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(''); }}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                mode === 'login' ? 'bg-royal-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <KeyRound className="mr-1.5 inline h-3.5 w-3.5" /> Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setError(''); }}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                mode === 'register' ? 'bg-royal-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              <UserPlus className="mr-1.5 inline h-3.5 w-3.5" /> Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="label-text">Full Name</label>
                <input className="input-field" value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Dr. Alex Rivera" />
              </div>
            )}
            <div>
              <label className="label-text">Email Address</label>
              <input type="email" className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="responder@rescuesphere.xr" />
            </div>
            <div>
              <label className="label-text">Password</label>
              <input type="password" className="input-field" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="••••••••" />
            </div>
            {mode === 'register' && (
              <>
                <div>
                  <label className="label-text">Operational Role</label>
                  <select className="input-field" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
                    {(Object.keys(ROLE_LABELS) as UserRole[]).map((r) => (
                      <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label-text">Badge / ID</label>
                    <input className="input-field" value={badgeNumber} onChange={(e) => setBadgeNumber(e.target.value)} placeholder="SAR-204" />
                  </div>
                  <div>
                    <label className="label-text">Organization</label>
                    <input className="input-field" value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="City EMS" />
                  </div>
                </div>
              </>
            )}

            {error && (
              <div className="rounded-xl border border-red-400/45 bg-red-500/15 px-3.5 py-2.5 text-xs text-red-200">
                {error}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting ? 'Authenticating…' : mode === 'login' ? 'Sign In to Command' : 'Register & Enter Command'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
