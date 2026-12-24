import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Bell,
  Building2,
  CloudLightning,
  CloudRain,
  Download,
  Gamepad2,
  Glasses,
  Globe,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  Radio,
  Siren,
  UserCircle2,
  Users,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { SimulatedBadge } from './SimulatedBadge';
import { SafetyGuideModal } from './SafetyGuideModal';
import { StormBackdrop } from './StormBackdrop';
import { useAuth } from '../lib/auth';
import { useLanguage, type AppLang } from '../lib/i18n';
import { useWeather } from '../lib/weather';
import { isLocalDemoActive } from '../lib/demoStore';
import { ROLE_LABELS } from '../lib/utils';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Command Dashboard', icon: LayoutDashboard },
  { to: '/map', label: 'Live Disaster Map', icon: Map },
  { to: '/triage', label: 'Emergency Triage', icon: Activity },
  { to: '/xr-training', label: 'XR Training Center', icon: Glasses, highlight: true, badge: '3D' },
  { to: '/games', label: 'Training Games', icon: Gamepad2, highlight: true, badge: '6' },
  { to: '/teams', label: 'Rescue Teams', icon: Users },
  { to: '/alerts', label: 'Alerts & SOS', icon: Bell },
  { to: '/facilities', label: 'Hospitals & Shelters', icon: Building2 },
  { to: '/analytics', label: 'Analytics & Reports', icon: BarChart3 },
  { to: '/profile', label: 'Profile & Settings', icon: UserCircle2 },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout, wsConnected } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { weather, setMode } = useWeather();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [localDemo, setLocalDemo] = useState(isLocalDemoActive());
  const [opsClock, setOpsClock] = useState(() => new Date().toLocaleTimeString([], { hour12: false }));
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);

  React.useEffect(() => {
    const tick = window.setInterval(() => {
      setOpsClock(new Date().toLocaleTimeString([], { hour12: false }));
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  React.useEffect(() => {
    const handler = (e: Event) => setLocalDemo(Boolean((e as CustomEvent).detail));
    window.addEventListener('rs-demo-mode', handler);
    const onInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', onInstall);
    return () => {
      window.removeEventListener('rs-demo-mode', handler);
      window.removeEventListener('beforeinstallprompt', onInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const rainEnabled = weather.activeMode !== 'off';
  const WeatherIcon = rainEnabled ? CloudLightning : CloudRain;

  return (
    <div className="relative min-h-screen flex bg-transparent text-slate-100">
      <StormBackdrop mode={weather.activeMode} />
      {/* Sidebar drawer backdrop (all screen sizes) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Collapsible Sidebar Drawer (opens via 3-line menu button) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#dfd0bc] bg-[#fbf7f0]/95 shadow-2xl shadow-[#3e291b]/20 backdrop-blur-xl transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#e3d5c2] px-5">
          <button onClick={() => { navigate('/'); setSidebarOpen(false); }} className="text-left">
            <Logo />
          </button>
          <button
            className="rounded-lg border border-[#d6c5ae] bg-[#f2e9dc] p-1.5 text-[#4a3222] transition hover:bg-[#e5d6c1]"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map(({ to, label, icon: Icon, highlight, badge }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${isActive
                  ? 'border border-[#c7744b] bg-[#f2dfce] text-[#7c2d12]'
                  : highlight
                    ? 'text-[#3a2619] hover:bg-[#f2e8da] border border-[#e2d3be]'
                    : 'text-[#5a4130] hover:bg-[#f2e8da] hover:text-[#2a1c12] border border-transparent'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{t.nav[to] || label}</span>
              {badge && (
                <span className="ml-auto rounded-md bg-[#a64720]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#8c3a19]">
                  {badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-blue-400/15 p-3">
          {user ? (
            <div className="rounded-2xl border border-blue-400/20 bg-navy-950/70 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">{user.full_name}</p>
                  <p className="truncate text-[10px] text-cyan-300">{ROLE_LABELS[user.role]}</p>
                </div>
                <button
                  onClick={handleLogout}
                  title="Sign out"
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-500/20 hover:text-red-300"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <button onClick={() => navigate('/auth')} className="btn-primary w-full text-xs">
              {t.signIn}
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#dfd0bc] bg-[#fbf7f0]/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6c5ae] bg-[#f2e9dc] text-[#3d281a] transition hover:bg-[#e5d6c1]"
              aria-label="Open navigation menu"
              title="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button onClick={() => navigate('/')} className="hidden sm:block text-left pr-1" title="RescueSphere XR Home">
              <Logo compact />
            </button>
            <span className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-[#dfd0bc] bg-[#f3ebdf] px-2.5 py-1 font-mono text-[11px] font-medium text-[#4a3222]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {opsClock}
            </span>
            <SimulatedBadge label={t.simulatedEnv} className="hidden sm:inline-flex" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                wsConnected
                  ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                  : 'border-blue-400/30 bg-blue-500/15 text-cyan-200'
              }`}
              title={localDemo ? 'Running in local browser storage; start the API server for PostgreSQL multi-user sync.' : 'Connected to live collaboration server.'}
            >
              <Radio className={`h-3 w-3 ${wsConnected ? 'animate-pulse text-emerald-300' : 'text-cyan-300'}`} />
              {wsConnected ? t.collabLive : t.standaloneMode}
            </span>
          </div>

          <div className="relative flex items-center gap-2">
            <button
              onClick={() => setMode(rainEnabled ? 'off' : 'storm')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                rainEnabled
                  ? 'border-[#c7744b] bg-[#f4dfce] text-[#8c3a19] hover:bg-[#ebd0ba]'
                  : 'border-[#d6c5ae] bg-[#f2e9dc] text-[#7c6250] hover:bg-[#e5d6c1]'
              }`}
              title={rainEnabled ? 'Click to turn OFF rain & lightning animation' : 'Click to turn ON rain & lightning animation'}
            >
              <WeatherIcon className={`h-3.5 w-3.5 ${rainEnabled ? 'text-[#a64720]' : 'text-[#947d69]'}`} />
              <span>{rainEnabled ? t.rainOn : t.rainOff}</span>
            </button>
            {installPrompt && (
              <button
                onClick={handleInstallApp}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-3 py-1.5 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
                title="Install RescueSphere XR as a standalone app"
              >
                <Download className="h-3.5 w-3.5 text-cyan-200" />
                <span className="hidden md:inline">{t.installApp}</span>
              </button>
            )}
            <button
              onClick={() => setGuideOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/25"
              title="Offline-ready First-Aid & Safety Guidelines"
            >
              <HeartPulse className="h-3.5 w-3.5 text-emerald-300" />
              <span className="hidden md:inline">{t.safetyGuide}</span>
            </button>
            <div className="inline-flex items-center gap-1 rounded-xl border border-blue-400/25 bg-navy-900/80 px-2 py-1 text-xs text-cyan-200">
              <Globe className="h-3.5 w-3.5 text-cyan-300" />
              <select
                aria-label="Language"
                value={lang}
                onChange={(e) => setLang(e.target.value as AppLang)}
                className="bg-transparent text-xs font-semibold text-[#2a1c12] outline-none"
              >
                <option value="en" className="bg-[#fffdf9] text-[#2a1c12]">English (EN)</option>
                <option value="hi" className="bg-[#fffdf9] text-[#2a1c12]">हिन्दी (HI)</option>
                <option value="mr" className="bg-[#fffdf9] text-[#2a1c12]">मराठी (MR)</option>
                <option value="es" className="bg-[#fffdf9] text-[#2a1c12]">Español (ES)</option>
              </select>
            </div>
            <button
              onClick={() => navigate('/alerts?sos=1')}
              className="btn-danger px-3.5 py-2 text-xs font-bold tracking-wider"
            >
              <Siren className="h-4 w-4 animate-pulse" />
              {t.sos}
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6">{children}</main>
      </div>
      <SafetyGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
};
