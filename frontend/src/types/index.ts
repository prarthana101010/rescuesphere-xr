export type UserRole = 'admin' | 'coordinator' | 'medical_officer' | 'rescue_member' | 'trainee';
export type TriageCategory = 'RED' | 'YELLOW' | 'GREEN' | 'BLACK';
export type Severity = 'critical' | 'high' | 'moderate' | 'low';

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
  badge_number?: string | null;
  organization?: string | null;
  phone?: string | null;
  is_active: boolean;
  notifications_enabled: boolean;
  preferred_units: 'metric' | 'imperial';
  created_at: string;
}

export interface Incident {
  id: number;
  code: string;
  title: string;
  incident_type: 'flood' | 'earthquake' | 'fire' | 'mass_casualty' | 'storm' | 'hazmat';
  severity: Severity;
  status: 'active' | 'contained' | 'monitoring' | 'resolved';
  description: string;
  location_name: string;
  latitude: number;
  longitude: number;
  radius_meters: number;
  affected_population: number;
  is_simulated: boolean;
  created_at: string;
  updated_at: string;
}

export interface Patient {
  id: number;
  patient_code: string;
  full_name: string;
  age: number;
  gender: string;
  incident_id?: number | null;
  injury_summary: string;
  respiratory_rate?: number | null;
  heart_rate?: number | null;
  blood_pressure?: string | null;
  spo2?: number | null;
  capillary_refill_sec?: number | null;
  mental_status: 'alert' | 'verbal' | 'pain' | 'unresponsive';
  can_walk: boolean;
  medical_observations: string;
  triage_category: TriageCategory;
  triage_protocol: string;
  status: 'awaiting' | 'in_treatment' | 'transported' | 'stabilized' | 'deceased';
  location_label: string;
  assigned_facility_id?: number | null;
  triaged_by_name: string;
  is_simulated: boolean;
  created_at: string;
  updated_at: string;
}

export interface RescueTeam {
  id: number;
  code: string;
  name: string;
  specialty: string;
  leader_name: string;
  contact_radio: string;
  member_count: number;
  members_json: Array<{ name: string; role: string }>;
  availability: 'available' | 'deployed' | 'standby' | 'off_duty';
  latitude: number;
  longitude: number;
  equipment_notes: string;
  missions_completed: number;
  is_simulated: boolean;
  updated_at: string;
}

export interface RescueMission {
  id: number;
  code: string;
  title: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'assigned' | 'en_route' | 'in_progress' | 'completed' | 'cancelled';
  progress_percent: number;
  location_name: string;
  latitude: number;
  longitude: number;
  team_id?: number | null;
  incident_id?: number | null;
  latest_update: string;
  is_simulated: boolean;
  created_at: string;
  updated_at: string;
}

export interface CommMessage {
  id: number;
  channel: string;
  sender_name: string;
  sender_role: string;
  message: string;
  priority: 'normal' | 'urgent' | 'critical';
  created_at: string;
}

export interface EmergencyAlert {
  id: number;
  code: string;
  title: string;
  message: string;
  alert_type: 'sos' | 'flood_warning' | 'seismic' | 'fire' | 'medical_surge' | 'evacuation' | 'incident';
  severity: 'critical' | 'high' | 'moderate' | 'info';
  status: 'active' | 'acknowledged' | 'dispatched' | 'resolved';
  source_label: string;
  is_simulated: boolean;
  location_name: string;
  latitude?: number | null;
  longitude?: number | null;
  contact_number?: string | null;
  created_by_name: string;
  created_at: string;
}

export interface Facility {
  id: number;
  code: string;
  name: string;
  facility_type: 'hospital' | 'medical_center' | 'shelter' | 'relief_center';
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  total_capacity: number;
  available_capacity: number;
  icu_beds_available: number;
  resources_json: string[];
  status: 'operational' | 'limited' | 'full' | 'offline';
  is_simulated: boolean;
  updated_at: string;
}

export interface Ambulance {
  id: number;
  call_sign: string;
  unit_type: string;
  status: 'available' | 'en_route' | 'on_scene' | 'transporting' | 'maintenance';
  latitude: number;
  longitude: number;
  assigned_crew: string;
  current_destination: string;
  is_simulated: boolean;
  updated_at: string;
}

export interface TrainingScenario {
  id: number;
  slug: string;
  title: string;
  scenario_type: 'flood' | 'earthquake' | 'fire' | 'mass_casualty';
  difficulty: string;
  duration_minutes: number;
  summary: string;
  protocol_notes: string;
  objectives_json: Array<{ id: string; label: string }>;
  victim_count: number;
  accent_color: string;
}

export interface TrainingSession {
  id: number;
  scenario_id: number;
  trainee_name: string;
  mode: 'desktop_3d' | 'webxr_vr';
  score: number;
  max_score: number;
  elapsed_seconds: number;
  triage_accuracy: number;
  completed_objectives_json: string[];
  triage_results_json: Array<Record<string, unknown>>;
  status: string;
  completed_at: string;
}

export interface DashboardOverview {
  is_simulated_environment: boolean;
  situation_status: string;
  kpis: {
    active_incidents: number;
    total_incidents: number;
    total_victims: number;
    awaiting_patients: number;
    available_teams: number;
    deployed_teams: number;
    total_teams: number;
    available_ambulances: number;
    total_ambulances: number;
    hospitals: number;
    shelters: number;
    active_missions: number;
    completed_sessions: number;
    avg_training_score: number;
  };
  triage_counts: Record<TriageCategory, number>;
  severity_counts: Record<Severity, number>;
  weather: {
    source: string;
    is_live: boolean;
    location: string;
    condition: string;
    temperature_c: number;
    humidity_pct: number;
    wind_kmh: number;
    visibility_km: number;
    pressure_hpa: number;
    flood_risk: string;
    forecast: Array<{ label: string; rain_mm: number; wind_kmh: number }>;
  };
  recent_alerts: Array<{
    id: number;
    code: string;
    title: string;
    message: string;
    severity: string;
    alert_type: string;
    status: string;
    location_name: string;
    is_simulated: boolean;
    created_at: string;
  }>;
  recent_incidents: Array<{
    id: number;
    code: string;
    title: string;
    incident_type: string;
    severity: string;
    status: string;
    location_name: string;
    affected_population: number;
    is_simulated: boolean;
  }>;
}

export interface AnalyticsSummary {
  is_simulated: boolean;
  totals: {
    incidents: number;
    victims: number;
    missions: number;
    mission_completion_rate: number;
    training_sessions: number;
    avg_training_score: number;
    facility_utilization_pct: number;
    ambulance_utilization_pct: number;
  };
  incidents_by_type: Array<{ name: string; count: number }>;
  triage_distribution: Array<{ name: string; key: string; count: number; color: string }>;
  team_performance: Array<{ name: string; code: string; completed: number; members: number; availability: string }>;
  mission_status: Array<{ name: string; count: number }>;
  training_by_scenario: Array<{ name: string; avgScore: number; avgAccuracy: number; sessions: number }>;
  resource_utilization: Array<{ name: string; used: number; available: number }>;
}
