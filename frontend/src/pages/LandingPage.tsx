import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CloudRain,
  Droplets,
  Glasses,
  MapPin,
  ShieldCheck,
  Siren,
  Users,
  Wind,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { HeroScene } from '../components/xr/HeroScene';
import { SimulatedBadge } from '../components/SimulatedBadge';
import { StormBackdrop } from '../components/StormBackdrop';
import { useWeather } from '../lib/weather';
import { useLanguage, type AppLang } from '../lib/i18n';

const FEATURES = [
  {
    icon: Glasses,
    title: 'Interactive 3D XR Training',
    desc: 'Four multi-hazard 3D simulations (Flood, Earthquake, Fire, Mass-Casualty) with WebXR VR support and desktop 3D walk mode.',
  },
  {
    icon: Activity,
    title: 'Color-Coded START Triage',
    desc: 'Standard RED / YELLOW / GREEN / BLACK categorization with vitals logging and explicit personnel-responsibility governance.',
  },
  {
    icon: MapPin,
    title: 'Live Geospatial Disaster Map',
    desc: 'Leaflet + OpenStreetMap layers for flood zones, fires, hospitals, shelters, ambulances, rescue teams, and evacuation corridors.',
  },
  {
    icon: Users,
    title: 'Collaborative Command Hub',
    desc: 'Role-based coordination across 5 responder roles with WebSocket live updates, mission assignment, and emergency radio comms.',
  },
  {
    icon: Siren,
    title: 'SOS & Alert Management',
    desc: 'Rapid incident reporting, browser location sharing with consent, severity tracking, and clearly labeled simulated drill alerts.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Report Exports',
    desc: 'Interactive Recharts insights covering triage loads, mission completion, training scores, and one-click PDF/CSV report export.',
  },
];

const STEPS = [
  { num: '01', title: 'Select Role & Scenario', desc: 'Authenticate with role-based permissions or launch an XR disaster briefing.' },
  { num: '02', title: 'Assess & Triage Victims', desc: 'Inspect simulated injuries and vital signs, then assign verified triage categories.' },
  { num: '03', title: 'Coordinate Response', desc: 'Dispatch rescue teams, track ambulances on the map, and share live WebSocket updates.' },
  { num: '04', title: 'Review & Export Reports', desc: 'Save XR performance scores and export operational summaries as PDF or CSV.' },
];

export const LandingPage: React.FC = () => {
  const { weather } = useWeather();
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="relative min-h-screen text-slate-100">
      <StormBackdrop mode={weather.activeMode} />
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#e3d5c2] bg-[#fbf7f0]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-cyan-300 transition">Features</a>
            <a href="#how-it-works" className="hover:text-cyan-300 transition">How It Works</a>
            <a href="#xr-training" className="hover:text-cyan-300 transition">XR Training</a>
          </nav>
          <div className="flex items-center gap-2.5">
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as AppLang)}
              className="rounded-xl border border-[#d6c5ae] bg-[#fffdf9] px-2.5 py-1.5 text-xs font-semibold text-[#2a1c12] outline-none"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="mr">मराठी</option>
              <option value="es">Español</option>
            </select>
            <Link to="/auth" className="btn-secondary py-2 px-4 text-xs">{t.signIn}</Link>
            <Link to="/dashboard" className="btn-primary py-2 px-4 text-xs">{t.nav['/dashboard']}</Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <SimulatedBadge label={t.heroBadge} />
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.heroTitleA}{' '}
            <span className="text-[#a64720]">
              {t.heroTitleB}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {t.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/xr-training" className="btn-primary px-6 py-3 text-sm">
              <Glasses className="h-4 w-4" />
              {t.startSimulation}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/dashboard" className="btn-secondary px-6 py-3 text-sm">
              {t.exploreDashboard}
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-cyan-100/80">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> WebXR + Desktop 3D</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> PostgreSQL + FastAPI</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> Live WebSockets</span>
          </div>
        </div>

        <div className="glass-panel relative overflow-hidden p-4">
          <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-cyan-400/30 bg-navy-950/75 px-3 py-1 text-[11px] font-semibold text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            Interactive 3D Command Sphere
          </div>
          <HeroScene />
        </div>
      </section>

      {/* Key Metrics Band */}
      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="glass-card grid grid-cols-2 gap-6 p-6 sm:grid-cols-4">
          {[
            { val: '4', label: '3D XR Disaster Scenarios' },
            { val: '5', label: 'RBAC Responder Roles' },
            { val: 'START', label: 'Color-Coded Triage Protocol' },
            { val: 'PDF / CSV', label: 'One-Click Operational Exports' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">{stat.val}</div>
              <div className="mt-1 text-xs text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Numbered 01–10 Capability Pills (inspired by reference visual language) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            ['01', 'Real-Time Alerts'],
            ['02', 'SOS Button'],
            ['03', 'GPS Navigation & Safe Routes'],
            ['04', 'Offline First-Aid Guides'],
            ['05', 'Safety Tips & Guidelines'],
            ['06', 'Multilingual Support (EN/हि/ES)'],
            ['07', 'XR Triage Training'],
            ['08', 'Shelter & Hospital Locator'],
            ['09', 'Emergency Contacts'],
            ['10', 'Disaster History & Analytics'],
          ].map(([num, label]) => (
            <span key={num} className="feature-pill-badge">
              <span className="feature-pill-num">{num}</span>
              <span>{label}</span>
            </span>
          ))}
        </div>

        {/* Original 3-Panel Mobile-Inspired Showcase */}
        <div className="mt-12 grid items-end gap-6 md:grid-cols-3">
          {/* Left Panel: Luminous Blue Weather Card */}
          <div className="phone-frame bg-navy-950">
            <div className="blue-hero-card m-2.5 rounded-[1.7rem] p-5 text-center">
              <p className="text-xs font-semibold text-white/95">Metro Bay Sector (Sim)</p>
              <CloudRain className="mx-auto mt-3 h-14 w-14 text-white drop-shadow" />
              <div className="mt-1 font-display text-5xl font-bold tracking-tight">24°C</div>
              <p className="text-xs text-sky-100">Heavy Rain & Gusts</p>
              <div className="blue-hero-substrip mt-4 grid grid-cols-3 gap-2 p-2.5 text-[10px]">
                <div><Wind className="mx-auto h-3.5 w-3.5" /><div className="mt-0.5 font-bold">42 km/h</div><div className="opacity-80">Wind</div></div>
                <div><Droplets className="mx-auto h-3.5 w-3.5" /><div className="mt-0.5 font-bold">88%</div><div className="opacity-80">Humidity</div></div>
                <div><CloudRain className="mx-auto h-3.5 w-3.5" /><div className="mt-0.5 font-bold">78%</div><div className="opacity-80">Precip.</div></div>
              </div>
            </div>
            <div className="px-4 pb-4 pt-1">
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>+1h</span><span>+2h</span><span className="font-bold text-cyan-300">Peak</span><span>+4h</span><span>+6h</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-navy-800 overflow-hidden">
                <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300" />
              </div>
            </div>
          </div>

          {/* Center Panel: Early Warning & Recent Quake */}
          <div className="phone-frame bg-slate-50 text-slate-900 p-4 md:-translate-y-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-royal-600" /> Training Sector</span>
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold text-amber-700">SIMULATED</span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#4f93ff] to-[#2563eb] p-4 text-white shadow-md">
              <div>
                <div className="font-display text-3xl font-bold">24°C</div>
                <div className="text-[11px] text-sky-100">Rain Alert Active</div>
              </div>
              <CloudRain className="h-9 w-9 text-white" />
            </div>
            <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-royal-600 uppercase">Recent Quake (Sim)</p>
                  <p className="text-sm font-bold text-slate-900">Magnitude 6.4</p>
                  <p className="text-[10px] text-slate-500">Harbor Annex · Sector 4</p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                  <span className="h-3.5 w-3.5 rounded-full bg-red-500 animate-pulse" />
                </span>
              </div>
            </div>
            <p className="mt-3 text-[11px] font-bold text-slate-700">Early Warning</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-gradient-to-b from-[#3b7ef6] to-[#1d4ed8] p-2.5 text-white">
                <p className="text-[10px] font-bold">Flash Flood</p>
                <p className="mt-0.5 text-[9px] text-sky-100">High ground alert</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-[#60a5fa] to-[#2563eb] p-2.5 text-white">
                <p className="text-[10px] font-bold">Strong Winds</p>
                <p className="mt-0.5 text-[9px] text-sky-100">Gusts to 49 km/h</p>
              </div>
            </div>
          </div>

          {/* Right Panel: Epicenter / Evacuation Detail */}
          <div className="phone-frame bg-white text-slate-900">
            <div className="relative h-44 bg-gradient-to-br from-[#67a9ff] via-[#3b82f6] to-[#1e40af] p-3">
              <div className="flex justify-center gap-1.5">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-royal-600 shadow">Recent</span>
                <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-semibold text-white">M &gt; 5</span>
                <span className="rounded-full bg-white/25 px-2.5 py-0.5 text-[10px] font-semibold text-white">Active</span>
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-500/30">
                  <span className="h-4 w-4 rounded-full bg-red-500 ring-4 ring-white/70" />
                </span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2.5 text-center text-[10px]">
                <div><div className="font-bold text-slate-900">INC-202</div><div className="text-slate-500">Code</div></div>
                <div><div className="font-bold text-red-600">6.4 M</div><div className="text-slate-500">Sim Scale</div></div>
                <div><div className="font-bold text-royal-600">420 m</div><div className="text-slate-500">Radius</div></div>
              </div>
              <p className="mt-3 text-xs font-bold text-slate-900">Harbor Annex Collapse (Sim)</p>
              <p className="mt-1 text-[10px] text-slate-500">
                USAR extraction active · 4-sector START triage established · Route linked to Metro Bay Trauma Center.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Mission-Ready Response Capabilities
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300">
            Designed like a modern emergency operations center — with transparent simulated training indicators and strict human-in-the-loop medical triage accountability.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-6 transition hover:-translate-y-0.5 hover:border-cyan-300/40">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-royal-600/40 to-cyan-500/20 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold text-white">How It Works</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.num} className="glass-card p-5">
              <span className="font-display text-3xl font-bold text-cyan-400/60">{step.num}</span>
              <h3 className="mt-2 text-base font-bold text-white">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* XR Training Spotlight */}
      <section id="xr-training" className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="glass-panel overflow-hidden p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Standout Module</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Immersive XR Training Center
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Walk through flooded neighborhoods, collapsed concrete annexes, smoke-filled industrial bays, and
                multi-vehicle mass-casualty pileups. Practice triage, locate safe evacuation exits, radio command beacons,
                and persist scored training reports directly to PostgreSQL.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Flood Rescue', 'Earthquake Collapse', 'Fire Evacuation', 'Mass-Casualty (MCI)'].map((tag) => (
                  <span key={tag} className="rounded-full border border-blue-400/30 bg-navy-950/70 px-3 py-1 text-xs text-cyan-200">
                    {tag}
                  </span>
                ))}
              </div>
              <Link to="/xr-training" className="btn-primary mt-7">
                Enter XR Training Center
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'RED — Immediate', color: 'border-red-400/45 bg-red-950/40 text-red-200' },
                { label: 'YELLOW — Delayed', color: 'border-amber-400/45 bg-amber-950/40 text-amber-200' },
                { label: 'GREEN — Minor', color: 'border-emerald-400/45 bg-emerald-950/40 text-emerald-200' },
                { label: 'BLACK — Expectant', color: 'border-slate-400/45 bg-slate-900/70 text-slate-200' },
              ].map((cat) => (
                <div key={cat.label} className={`rounded-2xl border p-5 ${cat.color}`}>
                  <ShieldCheck className="h-5 w-5 opacity-80" />
                  <p className="mt-3 text-sm font-bold">{cat.label}</p>
                  <p className="mt-1 text-[11px] opacity-80">Personnel-verified decision</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-400/15 bg-navy-950/90 py-8 text-center text-xs text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <Logo compact />
          <p>RescueSphere XR · 3MED 03 Demonstration Platform · Simulated data is clearly labeled throughout.</p>
          <p>© 2026 RescueSphere XR</p>
        </div>
      </footer>
    </div>
  );
};
