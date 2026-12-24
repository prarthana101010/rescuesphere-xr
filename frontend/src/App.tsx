import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './lib/auth';
import { LanguageProvider } from './lib/i18n';
import { WeatherProvider } from './lib/weather';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { MapPage } from './pages/MapPage';
import { TriagePage } from './pages/TriagePage';
import { XRTrainingPage } from './pages/XRTrainingPage';
import { ScenarioDetailsPage } from './pages/ScenarioDetailsPage';
import { GamesPage } from './pages/GamesPage';
import { TeamsPage } from './pages/TeamsPage';
import { AlertsPage } from './pages/AlertsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProfilePage } from './pages/ProfilePage';

const AppShell: React.FC<{ children: React.ReactNode; requireAuth?: boolean }> = ({
  children,
  requireAuth = true,
}) => {
  const inner = <Layout>{children}</Layout>;
  return requireAuth ? <ProtectedRoute>{inner}</ProtectedRoute> : inner;
};

export function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <WeatherProvider>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthPage />} />

              {/* Public-previewable flagship modules (mutations still require JWT & RBAC) */}
              <Route path="/dashboard" element={<AppShell requireAuth={false}><DashboardPage /></AppShell>} />
              <Route path="/map" element={<AppShell requireAuth={false}><MapPage /></AppShell>} />
              <Route path="/xr-training" element={<AppShell requireAuth={false}><XRTrainingPage /></AppShell>} />
              <Route path="/games" element={<AppShell requireAuth={false}><GamesPage /></AppShell>} />
              <Route path="/scenarios/:slug" element={<AppShell requireAuth={false}><ScenarioDetailsPage /></AppShell>} />
              <Route path="/facilities" element={<AppShell requireAuth={false}><FacilitiesPage /></AppShell>} />
              <Route path="/analytics" element={<AppShell requireAuth={false}><AnalyticsPage /></AppShell>} />

              {/* Authenticated & role-governed operational modules */}
              <Route path="/triage" element={<AppShell requireAuth><TriagePage /></AppShell>} />
              <Route path="/teams" element={<AppShell requireAuth><TeamsPage /></AppShell>} />
              <Route path="/alerts" element={<AppShell requireAuth><AlertsPage /></AppShell>} />
              <Route path="/profile" element={<AppShell requireAuth><ProfilePage /></AppShell>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AuthProvider>
        </WeatherProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
