import type {
  Ambulance,
  AnalyticsSummary,
  CommMessage,
  DashboardOverview,
  EmergencyAlert,
  Facility,
  Incident,
  Patient,
  RescueMission,
  RescueTeam,
  TrainingScenario,
  TrainingSession,
  User,
  UserRole,
} from '../types';

const STORE_KEY = 'rescuesphere_local_demo_v1';

interface DemoDB {
  users: Array<User & { password: string }>;
  currentUserId: number;
  incidents: Incident[];
  patients: Patient[];
  teams: RescueTeam[];
  missions: RescueMission[];
  messages: CommMessage[];
  alerts: EmergencyAlert[];
  facilities: Facility[];
  ambulances: Ambulance[];
  scenarios: TrainingScenario[];
  sessions: TrainingSession[];
}

const nowIso = () => new Date().toISOString();

function createInitialDB(): DemoDB {
  const ts = nowIso();
  return {
    currentUserId: 1,
    users: [
      { id: 1, full_name: 'Cmdr. Elena Vance', email: 'admin@rescuesphere.xr', password: 'RescueAdmin2026!', role: 'admin', badge_number: 'ADM-001', organization: 'RescueSphere Command Authority', phone: '+1-555-0101', is_active: true, notifications_enabled: true, preferred_units: 'metric', created_at: ts },
      { id: 2, full_name: 'Marcus Chen', email: 'coordinator@rescuesphere.xr', password: 'CoordDemo2026!', role: 'coordinator', badge_number: 'DRC-014', organization: 'Regional Disaster Operations', phone: '+1-555-0102', is_active: true, notifications_enabled: true, preferred_units: 'metric', created_at: ts },
      { id: 3, full_name: 'Dr. Priya Nair', email: 'medical@rescuesphere.xr', password: 'MedDemo2026!', role: 'medical_officer', badge_number: 'MED-042', organization: 'Emergency Trauma Directorate', phone: '+1-555-0103', is_active: true, notifications_enabled: true, preferred_units: 'metric', created_at: ts },
      { id: 4, full_name: 'Sgt. Liam Brooks', email: 'rescue@rescuesphere.xr', password: 'TeamDemo2026!', role: 'rescue_member', badge_number: 'SAR-118', organization: 'Alpha Swift-Water & USAR', phone: '+1-555-0104', is_active: true, notifications_enabled: true, preferred_units: 'metric', created_at: ts },
      { id: 5, full_name: 'Jordan Patel', email: 'trainee@rescuesphere.xr', password: 'TrainDemo2026!', role: 'trainee', badge_number: 'TRN-309', organization: 'XR Readiness Academy', phone: '+1-555-0105', is_active: true, notifications_enabled: true, preferred_units: 'metric', created_at: ts },
    ],
    facilities: [
      { id: 1, code: 'HSP-101', name: 'Metro Bay Trauma Center', facility_type: 'hospital', address: '140 Harbor Blvd, Sector 2 (Simulated)', phone: '+1-555-0201', latitude: 19.0845, longitude: 72.8855, total_capacity: 280, available_capacity: 64, icu_beds_available: 11, resources_json: ['Level-1 Trauma', 'Burn Unit', 'CT/MRI', 'Helipad', 'Blood Bank'], status: 'operational', is_simulated: true, updated_at: ts },
      { id: 2, code: 'HSP-102', name: 'Coastal General Hospital', facility_type: 'hospital', address: '28 Marine Ave, Sector 4 (Simulated)', phone: '+1-555-0202', latitude: 19.063, longitude: 72.869, total_capacity: 210, available_capacity: 38, icu_beds_available: 6, resources_json: ['ER Surge Ward', 'Orthopedics', 'Oxygen Plant'], status: 'limited', is_simulated: true, updated_at: ts },
      { id: 3, code: 'HSP-103', name: 'Northside Field Medical Hub', facility_type: 'medical_center', address: '82 Civic Link Rd, Sector 1 (Simulated)', phone: '+1-555-0203', latitude: 19.092, longitude: 72.864, total_capacity: 95, available_capacity: 41, icu_beds_available: 3, resources_json: ['Triage Tent', 'Stabilization Bay', 'Portable X-Ray'], status: 'operational', is_simulated: true, updated_at: ts },
      { id: 4, code: 'SHL-104', name: 'Central High-Ground Pavilion Shelter', facility_type: 'shelter', address: 'Civic Stadium Complex, Sector 3 (Simulated)', phone: '+1-555-0301', latitude: 19.0785, longitude: 72.8995, total_capacity: 600, available_capacity: 285, icu_beds_available: 0, resources_json: ['Potable Water', 'Backup Generators', 'Cots & Blankets', 'First Aid Desk'], status: 'operational', is_simulated: true, updated_at: ts },
      { id: 5, code: 'SHL-105', name: 'Eastbridge Relief & Supply Center', facility_type: 'relief_center', address: '12 Freight Terminal Way, Sector 5 (Simulated)', phone: '+1-555-0302', latitude: 19.058, longitude: 72.894, total_capacity: 420, available_capacity: 190, icu_beds_available: 0, resources_json: ['Food Rations', 'Charging Stations', 'Family Reunification'], status: 'operational', is_simulated: true, updated_at: ts },
    ],
    incidents: [
      { id: 1, code: 'INC-201', title: 'Lower Basin Flash Flood & Submersion', incident_type: 'flood', severity: 'critical', status: 'active', description: 'Simulated monsoon surge causing rapid water rise across residential blocks near the river bend.', location_name: 'Riverbend District, Sector 2', latitude: 19.0725, longitude: 72.8745, radius_meters: 850, affected_population: 1450, is_simulated: true, created_at: ts, updated_at: ts },
      { id: 2, code: 'INC-202', title: 'Partial Structural Collapse — Old Trade Annex', incident_type: 'earthquake', severity: 'critical', status: 'active', description: 'Simulated M6.4 aftershock event with compromised facade and trapped occupants requiring USAR extraction.', location_name: 'Harbor Annex, Sector 4', latitude: 19.0672, longitude: 72.8832, radius_meters: 420, affected_population: 320, is_simulated: true, created_at: ts, updated_at: ts },
      { id: 3, code: 'INC-203', title: 'Industrial Warehouse Thermal Fire', incident_type: 'fire', severity: 'high', status: 'active', description: 'Simulated electrical fault igniting storage bays. Heavy smoke drifting east.', location_name: 'Dockyard Industrial Park, Sector 5', latitude: 19.0615, longitude: 72.8885, radius_meters: 520, affected_population: 210, is_simulated: true, created_at: ts, updated_at: ts },
      { id: 4, code: 'INC-204', title: 'Expressway Multi-Vehicle Pileup (MCI)', incident_type: 'mass_casualty', severity: 'high', status: 'active', description: 'Simulated low-visibility rain collision involving transit shuttle and passenger vehicles.', location_name: 'Baylink Overpass Km 8, Sector 1', latitude: 19.0868, longitude: 72.8712, radius_meters: 350, affected_population: 65, is_simulated: true, created_at: ts, updated_at: ts },
    ],
    patients: [
      { id: 1, patient_code: 'VIC-1001', full_name: 'Aarav Mehta', age: 34, gender: 'male', incident_id: 2, injury_summary: 'Suspected tension pneumothorax and crush injury to left femur.', respiratory_rate: 34, heart_rate: 132, blood_pressure: '84/52', spo2: 86, capillary_refill_sec: 3.5, mental_status: 'verbal', can_walk: false, medical_observations: 'Trapped 40 min under concrete beam. Requires immediate decompression.', triage_category: 'RED', triage_protocol: 'START (Personnel Verified)', status: 'awaiting', location_label: 'Harbor Annex — Red Sector A', assigned_facility_id: 1, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 2, patient_code: 'VIC-1002', full_name: 'Sofia Morales', age: 52, gender: 'female', incident_id: 3, injury_summary: 'Partial-thickness burns (28% TBSA) with suspected inhalation injury.', respiratory_rate: 31, heart_rate: 124, blood_pressure: '92/60', spo2: 89, capillary_refill_sec: 2.8, mental_status: 'alert', can_walk: false, medical_observations: 'Hoarse voice and soot around nares. Priority ALS burn transfer.', triage_category: 'RED', triage_protocol: 'START (Personnel Verified)', status: 'in_treatment', location_label: 'Dockyard — Burn Staging', assigned_facility_id: 1, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 3, patient_code: 'VIC-1003', full_name: 'Daniel Okafor', age: 27, gender: 'male', incident_id: 4, injury_summary: 'Severe arterial bleeding right forearm; tourniquet applied.', respiratory_rate: 28, heart_rate: 128, blood_pressure: '88/58', spo2: 92, capillary_refill_sec: 3.1, mental_status: 'verbal', can_walk: false, medical_observations: 'IV access initiated at scene.', triage_category: 'RED', triage_protocol: 'START (Personnel Verified)', status: 'awaiting', location_label: 'Baylink Overpass — Red Tarp', assigned_facility_id: 1, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 4, patient_code: 'VIC-1004', full_name: 'Nadia Hassan', age: 41, gender: 'female', incident_id: 1, injury_summary: 'Closed right tibia fracture; mild hypothermia.', respiratory_rate: 20, heart_rate: 96, blood_pressure: '114/76', spo2: 96, capillary_refill_sec: 1.6, mental_status: 'alert', can_walk: false, medical_observations: 'Splinted and wrapped in thermal blanket.', triage_category: 'YELLOW', triage_protocol: 'START (Personnel Verified)', status: 'awaiting', location_label: 'Riverbend Boat Landing', assigned_facility_id: 2, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 5, patient_code: 'VIC-1005', full_name: 'Kenji Sato', age: 63, gender: 'male', incident_id: 4, injury_summary: 'Blunt chest contusion and dislocated left shoulder.', respiratory_rate: 22, heart_rate: 98, blood_pressure: '126/80', spo2: 95, capillary_refill_sec: 1.8, mental_status: 'alert', can_walk: false, medical_observations: 'Stable; monitor SpO2 every 10 min.', triage_category: 'YELLOW', triage_protocol: 'START (Personnel Verified)', status: 'in_treatment', location_label: 'Baylink Overpass — Yellow Tarp', assigned_facility_id: 2, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 6, patient_code: 'VIC-1006', full_name: 'Rachel Kim', age: 19, gender: 'female', incident_id: 2, injury_summary: 'Superficial scalp laceration, intact neuro exam.', respiratory_rate: 18, heart_rate: 88, blood_pressure: '118/74', spo2: 99, capillary_refill_sec: 1.2, mental_status: 'alert', can_walk: true, medical_observations: 'Directed to Green collection point.', triage_category: 'GREEN', triage_protocol: 'START (Personnel Verified)', status: 'stabilized', location_label: 'Harbor Annex — Green Zone', assigned_facility_id: 3, triaged_by_name: 'Sgt. Liam Brooks', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 7, patient_code: 'VIC-1007', full_name: 'Vikram Joshi', age: 46, gender: 'male', incident_id: 1, injury_summary: 'Minor hand abrasions and ankle sprain.', respiratory_rate: 16, heart_rate: 82, blood_pressure: '120/78', spo2: 99, capillary_refill_sec: 1.0, mental_status: 'alert', can_walk: true, medical_observations: 'Evacuated to Central Pavilion Shelter.', triage_category: 'GREEN', triage_protocol: 'START (Personnel Verified)', status: 'transported', location_label: 'Central Pavilion Shelter', assigned_facility_id: 4, triaged_by_name: 'Sgt. Liam Brooks', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 8, patient_code: 'VIC-1008', full_name: 'Unidentified Male #408', age: 58, gender: 'male', incident_id: 2, injury_summary: 'Catastrophic crush trauma; apneic after airway reposition.', respiratory_rate: 0, heart_rate: 0, blood_pressure: '0/0', spo2: 0, capillary_refill_sec: null, mental_status: 'unresponsive', can_walk: false, medical_observations: 'Simulated training case categorized BLACK under START protocol.', triage_category: 'BLACK', triage_protocol: 'START (Personnel Verified)', status: 'deceased', location_label: 'Harbor Annex — Expectant Sector', assigned_facility_id: null, triaged_by_name: 'Dr. Priya Nair', is_simulated: true, created_at: ts, updated_at: ts },
    ],
    teams: [
      { id: 1, code: 'TM-10', name: 'Alpha Swift-Water', specialty: 'Swift Water Rescue', leader_name: 'Sgt. Liam Brooks', contact_radio: 'CH-02', member_count: 6, members_json: [{ name: 'Liam Brooks', role: 'Team Lead' }, { name: 'Maya Singh', role: 'Boat Operator' }, { name: 'Carlos Diaz', role: 'Rescue Swimmer' }], availability: 'deployed', latitude: 19.0738, longitude: 72.8758, equipment_notes: '2 Zodiac boats, throw bags, thermal drysuits.', missions_completed: 14, is_simulated: true, updated_at: ts },
      { id: 2, code: 'TM-11', name: 'Bravo USAR Collapse', specialty: 'USAR Collapse', leader_name: 'Lt. Hannah Park', contact_radio: 'CH-04', member_count: 8, members_json: [{ name: 'Hannah Park', role: 'Incident Lead' }, { name: 'Omar Farooq', role: 'Structural Engineer' }], availability: 'deployed', latitude: 19.0679, longitude: 72.8825, equipment_notes: 'Hydraulic spreaders, acoustic listening rig, shoring kit.', missions_completed: 11, is_simulated: true, updated_at: ts },
      { id: 3, code: 'TM-12', name: 'Charlie Fire & Hazmat', specialty: 'Fire Suppression', leader_name: 'Capt. Derek Holt', contact_radio: 'CH-06', member_count: 7, members_json: [{ name: 'Derek Holt', role: 'Fire Captain' }, { name: 'Priya Menon', role: 'Thermal Recon' }], availability: 'deployed', latitude: 19.0622, longitude: 72.8878, equipment_notes: 'High-volume foam tender, FLIR cameras, SCBA.', missions_completed: 18, is_simulated: true, updated_at: ts },
      { id: 4, code: 'TM-13', name: 'Delta Field Medical', specialty: 'Field Medical', leader_name: 'Dr. Priya Nair', contact_radio: 'CH-08', member_count: 5, members_json: [{ name: 'Priya Nair', role: 'Triage Officer' }, { name: 'Emily Cho', role: 'Flight Nurse' }], availability: 'available', latitude: 19.0858, longitude: 72.8726, equipment_notes: 'START triage kits, portable ventilators.', missions_completed: 21, is_simulated: true, updated_at: ts },
      { id: 5, code: 'TM-14', name: 'Echo Evacuation Support', specialty: 'Evacuation Support', leader_name: 'Officer Nora Alvarez', contact_radio: 'CH-10', member_count: 6, members_json: [{ name: 'Nora Alvarez', role: 'Logistics Lead' }], availability: 'available', latitude: 19.0792, longitude: 72.8975, equipment_notes: 'High-clearance shuttles, solar floodlights.', missions_completed: 9, is_simulated: true, updated_at: ts },
    ],
    missions: [
      { id: 1, code: 'MSN-301', title: 'Rooftop Extraction — Riverbend Block C', description: 'Evacuate 14 stranded residents from flooded terrace.', priority: 'critical', status: 'in_progress', progress_percent: 65, location_name: 'Riverbend District, Block C', latitude: 19.0728, longitude: 72.8742, team_id: 1, incident_id: 1, latest_update: 'Boat 1 completed first shuttle (6 evacuated).', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 2, code: 'MSN-302', title: 'Void-Space Search & Shoring — Annex East', description: 'Stabilize cracked stairwell and extract trapped occupants.', priority: 'critical', status: 'in_progress', progress_percent: 42, location_name: 'Harbor Annex, East Wing', latitude: 19.0674, longitude: 72.8835, team_id: 2, incident_id: 2, latest_update: 'Timber shoring 70% complete.', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 3, code: 'MSN-303', title: 'Dockyard Smoke Corridor Containment', description: 'Protect eastern evacuation corridor.', priority: 'high', status: 'en_route', progress_percent: 30, location_name: 'Dockyard Industrial Park', latitude: 19.0617, longitude: 72.8888, team_id: 3, incident_id: 3, latest_update: 'Thermal drone confirms hotspot inside Bay 4.', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 4, code: 'MSN-304', title: 'Overpass Red-Tag Medical Transfer', description: 'Coordinate ALS transfer from Baylink MCI.', priority: 'high', status: 'assigned', progress_percent: 15, location_name: 'Baylink Overpass Km 8', latitude: 19.0868, longitude: 72.8712, team_id: 4, incident_id: 4, latest_update: 'Triage Officer confirmed 1 Red patient ready.', is_simulated: true, created_at: ts, updated_at: ts },
      { id: 5, code: 'MSN-305', title: 'Shelter Perimeter Lighting Setup', description: 'Backup solar floodlight installation completed.', priority: 'medium', status: 'completed', progress_percent: 100, location_name: 'Central Pavilion Shelter', latitude: 19.0785, longitude: 72.8995, team_id: 5, incident_id: 1, latest_update: 'All 6 solar light towers operational.', is_simulated: true, created_at: ts, updated_at: ts },
    ],
    messages: [
      { id: 1, channel: 'global-command', sender_name: 'Marcus Chen', sender_role: 'coordinator', message: 'All units: Multi-hazard XR training exercise active. Confirm radio check on assigned channels.', priority: 'urgent', created_at: ts },
      { id: 2, channel: 'global-command', sender_name: 'Sgt. Liam Brooks', sender_role: 'rescue_member', message: 'Alpha Swift-Water on scene at Riverbend Block C. First boat wave launched.', priority: 'normal', created_at: ts },
      { id: 3, channel: 'global-command', sender_name: 'Dr. Priya Nair', sender_role: 'medical_officer', message: 'Baylink MCI triage complete. 1 Red ready for immediate ALS transport.', priority: 'critical', created_at: ts },
      { id: 4, channel: 'medical-triage', sender_name: 'Dr. Priya Nair', sender_role: 'medical_officer', message: 'Reminder: Triage tags must always be verified by trained personnel.', priority: 'normal', created_at: ts },
    ],
    alerts: [
      { id: 1, code: 'ALT-501', title: 'Simulated Flash Flood Crest Warning', message: 'Water level rising 14 cm/hr in Riverbend Basin. Shift evacuation traffic to Northside Elevated Corridor.', alert_type: 'flood_warning', severity: 'critical', status: 'active', source_label: 'SIMULATED_DEMO', is_simulated: true, location_name: 'Riverbend District, Sector 2', latitude: 19.0725, longitude: 72.8745, contact_number: 'CH-02', created_by_name: 'Marcus Chen', created_at: ts },
      { id: 2, code: 'ALT-502', title: 'Simulated Aftershock Advisory (M4.2)', message: 'Secondary tremor simulated near Harbor Annex. Re-verify structural shoring.', alert_type: 'seismic', severity: 'high', status: 'acknowledged', source_label: 'SIMULATED_DEMO', is_simulated: true, location_name: 'Harbor Annex, Sector 4', latitude: 19.0672, longitude: 72.8832, contact_number: 'CH-04', created_by_name: 'Cmdr. Elena Vance', created_at: ts },
      { id: 3, code: 'ALT-503', title: 'Simulated Smoke Plume Evacuation Notice', message: 'Eastbound ventilation corridor closed near Dockyard Bay 4.', alert_type: 'fire', severity: 'high', status: 'dispatched', source_label: 'SIMULATED_DEMO', is_simulated: true, location_name: 'Dockyard Industrial Park', latitude: 19.0615, longitude: 72.8885, contact_number: 'CH-06', created_by_name: 'Sgt. Liam Brooks', created_at: ts },
      { id: 4, code: 'ALT-504', title: 'Simulated Trauma Surge Notification', message: 'Metro Bay Trauma Center preparing 3 additional resuscitation bays.', alert_type: 'medical_surge', severity: 'moderate', status: 'active', source_label: 'SIMULATED_DEMO', is_simulated: true, location_name: 'Metro Bay Trauma Center', latitude: 19.0845, longitude: 72.8855, contact_number: '+1-555-0201', created_by_name: 'Dr. Priya Nair', created_at: ts },
    ],
    ambulances: [
      { id: 1, call_sign: 'AMB-01', unit_type: 'ALS', status: 'available', latitude: 19.084, longitude: 72.8848, assigned_crew: 'Paramedic R. Vance / EMT L. Cruz', current_destination: 'Metro Bay Trauma Center', is_simulated: true, updated_at: ts },
      { id: 2, call_sign: 'AMB-02', unit_type: 'Mobile ICU', status: 'en_route', latitude: 19.0762, longitude: 72.8794, assigned_crew: 'Dr. A. Gomez / EMT K. Patel', current_destination: 'Harbor Annex (INC-202)', is_simulated: true, updated_at: ts },
      { id: 3, call_sign: 'AMB-03', unit_type: 'ALS', status: 'on_scene', latitude: 19.0862, longitude: 72.8719, assigned_crew: 'Paramedic S. Lee / EMT D. Brooks', current_destination: 'Baylink Overpass (INC-204)', is_simulated: true, updated_at: ts },
      { id: 4, call_sign: 'AMB-04', unit_type: 'BLS', status: 'available', latitude: 19.0642, longitude: 72.8705, assigned_crew: 'EMT M. Farah / EMT T. Reed', current_destination: 'Coastal General Standby', is_simulated: true, updated_at: ts },
      { id: 5, call_sign: 'AMB-05', unit_type: 'ALS', status: 'transporting', latitude: 19.0685, longitude: 72.886, assigned_crew: 'Paramedic J. Cole / Nurse N. Roy', current_destination: 'Metro Bay Burn Unit', is_simulated: true, updated_at: ts },
    ],
    scenarios: [
      { id: 1, slug: 'flood-rescue', title: 'Flood Rescue Simulation', scenario_type: 'flood', difficulty: 'Intermediate', duration_minutes: 12, summary: 'Navigate a submerged urban district with rising water currents, locate stranded victims, perform START triage, and confirm the high-ground exit.', protocol_notes: 'Prioritize rescuer flotation safety, check hypothermia signs, and route ambulatory survivors directly to high ground.', objectives_json: [{ id: 'triage_all', label: 'Assess & triage all injured victims in the flood zone' }, { id: 'identify_exit', label: 'Locate and confirm the High-Ground Evacuation Exit' }, { id: 'coordinate_boat', label: 'Trigger Rescue Boat / Radio Coordination beacon' }], victim_count: 4, accent_color: '#38bdf8' },
      { id: 2, slug: 'earthquake-collapse', title: 'Earthquake & Collapse Rescue', scenario_type: 'earthquake', difficulty: 'Advanced', duration_minutes: 15, summary: 'Enter an unstable collapsed concrete annex, identify crush-trauma victims, apply triage tags responsibly, and mark safe egress.', protocol_notes: 'Watch overhead slabs, prioritize airway/hemorrhage control, and escalate suspected crush syndrome.', objectives_json: [{ id: 'triage_all', label: 'Assess & triage all trapped/injured victims' }, { id: 'identify_exit', label: 'Mark the clear Structural Assembly Exit' }, { id: 'coordinate_boat', label: 'Check in with USAR Command Shoring Beacon' }], victim_count: 4, accent_color: '#f59e0b' },
      { id: 3, slug: 'fire-evacuation', title: 'Fire Emergency Evacuation', scenario_type: 'fire', difficulty: 'Intermediate', duration_minutes: 10, summary: 'Respond inside a smoke-compromised industrial facility with flame pockets. Triage burn/inhalation victims rapidly and confirm EXIT bays.', protocol_notes: 'Monitor smoke height and exit visibility; prioritize suspected airway burns.', objectives_json: [{ id: 'triage_all', label: 'Assess & triage all fire/smoke casualties' }, { id: 'identify_exit', label: 'Confirm the Safe Fire Assembly EXIT Door' }, { id: 'coordinate_boat', label: 'Activate Fire Suppression Coordination Radio' }], victim_count: 4, accent_color: '#ef4444' },
      { id: 4, slug: 'mass-casualty', title: 'Mass-Casualty Incident (MCI)', scenario_type: 'mass_casualty', difficulty: 'Expert', duration_minutes: 18, summary: 'Manage a multi-vehicle expressway collision with six simultaneous casualties across RED, YELLOW, GREEN, and BLACK sectors.', protocol_notes: 'Final triage decisions remain the responsibility of trained medical personnel.', objectives_json: [{ id: 'triage_all', label: 'Complete triage tagging for all 6 MCI casualties' }, { id: 'identify_exit', label: 'Verify Ambulance Loading & Egress Corridor' }, { id: 'coordinate_boat', label: 'Dispatch Trauma Surge update at Command Post' }], victim_count: 6, accent_color: '#a855f7' },
    ],
    sessions: [
      { id: 1, scenario_id: 1, trainee_name: 'Jordan Patel', mode: 'desktop_3d', score: 88, max_score: 100, elapsed_seconds: 342, triage_accuracy: 100, completed_objectives_json: ['triage_all', 'identify_exit', 'coordinate_boat'], triage_results_json: [], status: 'completed', completed_at: ts },
      { id: 2, scenario_id: 2, trainee_name: 'Sgt. Liam Brooks', mode: 'desktop_3d', score: 82, max_score: 100, elapsed_seconds: 495, triage_accuracy: 75, completed_objectives_json: ['triage_all', 'identify_exit', 'coordinate_boat'], triage_results_json: [], status: 'completed', completed_at: ts },
      { id: 3, scenario_id: 3, trainee_name: 'Dr. Priya Nair', mode: 'desktop_3d', score: 96, max_score: 100, elapsed_seconds: 274, triage_accuracy: 100, completed_objectives_json: ['triage_all', 'identify_exit', 'coordinate_boat'], triage_results_json: [], status: 'completed', completed_at: ts },
      { id: 4, scenario_id: 4, trainee_name: 'Marcus Chen', mode: 'desktop_3d', score: 91, max_score: 100, elapsed_seconds: 518, triage_accuracy: 83.3, completed_objectives_json: ['triage_all', 'identify_exit', 'coordinate_boat'], triage_results_json: [], status: 'completed', completed_at: ts },
    ],
  };
}

function loadDB(): DemoDB {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw) as DemoDB;
  } catch {
    // ignore storage parse issue
  }
  const fresh = createInitialDB();
  saveDB(fresh);
  return fresh;
}

function saveDB(db: DemoDB) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(db));
  } catch {
    // ignore quota errors
  }
}

function publicUser(u: User & { password?: string }): User {
  const { password: _p, ...rest } = u;
  return rest;
}

export function isLocalDemoActive(): boolean {
  try {
    return localStorage.getItem('rescuesphere_demo_fallback') === '1';
  } catch {
    return false;
  }
}

export function setLocalDemoActive(val: boolean) {
  try {
    localStorage.setItem('rescuesphere_demo_fallback', val ? '1' : '0');
    window.dispatchEvent(new CustomEvent('rs-demo-mode', { detail: val }));
  } catch {
    // ignore
  }
}

export function handleDemoRequest<T>(path: string, options: RequestInit = {}): T {
  const db = loadDB();
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(String(options.body)) : {};
  const [rawPath, queryStr] = path.split('?');
  const params = new URLSearchParams(queryStr || '');
  const currentUser = db.users.find((u) => u.id === db.currentUserId) || db.users[0];

  // Auth
  if (rawPath === '/api/auth/login' && method === 'POST') {
    const email = String(body.email || '').toLowerCase().trim();
    const user = db.users.find((u) => u.email.toLowerCase() === email && u.password === body.password);
    if (!user) throw new Error('Invalid demo email or password. Click a seeded account card on the left.');
    db.currentUserId = user.id;
    saveDB(db);
    return { access_token: `local-demo-${user.id}`, token_type: 'bearer', user: publicUser(user) } as unknown as T;
  }
  if (rawPath === '/api/auth/register' && method === 'POST') {
    const normalizedEmail = String(body.email || '').toLowerCase().trim();
    const existing = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      throw new Error('An account with this email already exists. Please switch to Sign In.');
    }
    const id = Math.max(0, ...db.users.map((u) => u.id)) + 1;
    const newUser: User & { password: string } = {
      id,
      full_name: String(body.full_name || 'Demo Responder').trim(),
      email: normalizedEmail || `user${id}@demo.xr`,
      password: body.password || 'Demo1234!',
      role: (body.role as UserRole) || 'trainee',
      badge_number: body.badge_number || `DEM-${id}`,
      organization: body.organization || 'RescueSphere Community User',
      phone: body.phone || null,
      is_active: true,
      notifications_enabled: true,
      preferred_units: 'metric',
      created_at: nowIso(),
    };
    db.users.push(newUser);
    db.currentUserId = id;
    saveDB(db);
    return { access_token: `local-demo-${id}`, token_type: 'bearer', user: publicUser(newUser) } as unknown as T;
  }
  if (rawPath === '/api/auth/me' && method === 'GET') {
    return publicUser(currentUser) as unknown as T;
  }
  if (rawPath === '/api/auth/me' && method === 'PATCH') {
    Object.assign(currentUser, body);
    saveDB(db);
    return publicUser(currentUser) as unknown as T;
  }

  // Dashboard
  if (rawPath === '/api/dashboard/overview') {
    const triage_counts = { RED: 0, YELLOW: 0, GREEN: 0, BLACK: 0 };
    db.patients.forEach((p) => { triage_counts[p.triage_category] = (triage_counts[p.triage_category] || 0) + 1; });
    const severity_counts = { critical: 0, high: 0, moderate: 0, low: 0 };
    db.incidents.forEach((i) => { severity_counts[i.severity] = (severity_counts[i.severity] || 0) + 1; });
    const avgScore = db.sessions.length ? db.sessions.reduce((s, x) => s + x.score, 0) / db.sessions.length : 0;
    const overview: DashboardOverview = {
      is_simulated_environment: true,
      situation_status: 'ELEVATED RESPONSE — SIMULATION EXERCISE',
      kpis: {
        active_incidents: db.incidents.filter((i) => i.status === 'active').length,
        total_incidents: db.incidents.length,
        total_victims: db.patients.length,
        awaiting_patients: db.patients.filter((p) => p.status === 'awaiting').length,
        available_teams: db.teams.filter((t) => t.availability === 'available').length,
        deployed_teams: db.teams.filter((t) => t.availability === 'deployed').length,
        total_teams: db.teams.length,
        available_ambulances: db.ambulances.filter((a) => a.status === 'available').length,
        total_ambulances: db.ambulances.length,
        hospitals: db.facilities.filter((f) => f.facility_type === 'hospital' || f.facility_type === 'medical_center').length,
        shelters: db.facilities.filter((f) => f.facility_type === 'shelter' || f.facility_type === 'relief_center').length,
        active_missions: db.missions.filter((m) => ['assigned', 'en_route', 'in_progress'].includes(m.status)).length,
        completed_sessions: db.sessions.length,
        avg_training_score: Math.round(avgScore * 10) / 10,
      },
      triage_counts,
      severity_counts,
      weather: {
        source: 'SIMULATED_SCENARIO_DATA',
        is_live: false,
        location: 'Metro Bay Training Sector (Simulated)',
        condition: 'Heavy Rain & Gusts',
        temperature_c: 24,
        humidity_pct: 88,
        wind_kmh: 42,
        visibility_km: 3.4,
        pressure_hpa: 996,
        flood_risk: 'Elevated',
        forecast: [
          { label: '+1h', rain_mm: 18, wind_kmh: 44 },
          { label: '+2h', rain_mm: 24, wind_kmh: 49 },
          { label: '+3h', rain_mm: 15, wind_kmh: 38 },
          { label: '+4h', rain_mm: 9, wind_kmh: 28 },
          { label: '+6h', rain_mm: 4, wind_kmh: 20 },
        ],
      },
      recent_alerts: db.alerts.slice(0, 5),
      recent_incidents: db.incidents.slice(0, 5),
    };
    return overview as unknown as T;
  }

  // Incidents
  if (rawPath === '/api/incidents' && method === 'GET') return db.incidents as unknown as T;
  if (rawPath === '/api/incidents' && method === 'POST') {
    const id = Math.max(0, ...db.incidents.map((i) => i.id)) + 1;
    const row: Incident = { id, code: `INC-${200 + id}`, status: 'active', description: '', is_simulated: true, ...body, created_at: nowIso(), updated_at: nowIso() };
    db.incidents.unshift(row);
    saveDB(db);
    return row as unknown as T;
  }

  // Patients
  if (rawPath === '/api/patients' && method === 'GET') {
    const q = (params.get('search') || '').toLowerCase();
    const list = q ? db.patients.filter((p) => `${p.full_name} ${p.patient_code} ${p.injury_summary}`.toLowerCase().includes(q)) : db.patients;
    return list as unknown as T;
  }
  if (rawPath === '/api/patients' && method === 'POST') {
    const id = Math.max(0, ...db.patients.map((p) => p.id)) + 1;
    const row: Patient = {
      id,
      patient_code: `VIC-${1000 + id}`,
      triage_protocol: 'START (Personnel Verified)',
      status: body.triage_category === 'BLACK' ? 'deceased' : 'awaiting',
      triaged_by_name: currentUser.full_name,
      is_simulated: true,
      ...body,
      created_at: nowIso(),
      updated_at: nowIso(),
    };
    db.patients.unshift(row);
    saveDB(db);
    return row as unknown as T;
  }
  const patMatch = rawPath.match(/^\/api\/patients\/(\d+)$/);
  if (patMatch && method === 'PATCH') {
    const p = db.patients.find((x) => x.id === Number(patMatch[1]));
    if (p) {
      Object.assign(p, body, { updated_at: nowIso() });
      if (body.triage_category) {
        p.triaged_by_name = currentUser.full_name;
        if (body.triage_category === 'BLACK') p.status = 'deceased';
      }
      saveDB(db);
      return p as unknown as T;
    }
  }

  // Teams, Missions, Messages
  if (rawPath === '/api/teams' && method === 'GET') return db.teams as unknown as T;
  if (rawPath === '/api/teams' && method === 'POST') {
    const id = Math.max(0, ...db.teams.map((x) => x.id)) + 1;
    const row: RescueTeam = { id, code: `TM-${10 + id}`, availability: 'available', missions_completed: 0, is_simulated: true, members_json: [], ...body, updated_at: nowIso() };
    db.teams.push(row);
    saveDB(db);
    return row as unknown as T;
  }
  if (rawPath === '/api/teams/missions' && method === 'GET') return db.missions as unknown as T;
  if (rawPath === '/api/teams/missions' && method === 'POST') {
    const id = Math.max(0, ...db.missions.map((x) => x.id)) + 1;
    const row: RescueMission = { id, code: `MSN-${300 + id}`, status: 'assigned', progress_percent: 0, latest_update: 'Mission dispatched.', is_simulated: true, ...body, created_at: nowIso(), updated_at: nowIso() };
    db.missions.unshift(row);
    saveDB(db);
    return row as unknown as T;
  }
  const msnMatch = rawPath.match(/^\/api\/teams\/missions\/(\d+)$/);
  if (msnMatch && method === 'PATCH') {
    const m = db.missions.find((x) => x.id === Number(msnMatch[1]));
    if (m) {
      Object.assign(m, body, { updated_at: nowIso() });
      if (body.status === 'completed') m.progress_percent = 100;
      saveDB(db);
      return m as unknown as T;
    }
  }
  if (rawPath === '/api/teams/messages' && method === 'GET') {
    const ch = params.get('channel') || 'global-command';
    return db.messages.filter((m) => m.channel === ch) as unknown as T;
  }
  if (rawPath === '/api/teams/messages' && method === 'POST') {
    const id = Math.max(0, ...db.messages.map((x) => x.id)) + 1;
    const row: CommMessage = { id, channel: body.channel || 'global-command', sender_name: currentUser.full_name, sender_role: currentUser.role, message: body.message, priority: body.priority || 'normal', created_at: nowIso() };
    db.messages.push(row);
    saveDB(db);
    return row as unknown as T;
  }

  // Alerts
  if (rawPath === '/api/alerts' && method === 'GET') return db.alerts as unknown as T;
  if (rawPath === '/api/alerts' && method === 'POST') {
    const id = Math.max(0, ...db.alerts.map((x) => x.id)) + 1;
    const row: EmergencyAlert = { id, code: `ALT-${500 + id}`, status: 'active', source_label: 'SIMULATED_LOCAL_DEMO', is_simulated: true, created_by_name: currentUser.full_name, ...body, created_at: nowIso() };
    db.alerts.unshift(row);
    saveDB(db);
    return row as unknown as T;
  }
  const altMatch = rawPath.match(/^\/api\/alerts\/(\d+)$/);
  if (altMatch && method === 'PATCH') {
    const a = db.alerts.find((x) => x.id === Number(altMatch[1]));
    if (a) { a.status = body.status; saveDB(db); return a as unknown as T; }
  }

  // Facilities
  if (rawPath === '/api/facilities' && method === 'GET') {
    const ft = params.get('facility_type');
    return (ft ? db.facilities.filter((f) => f.facility_type === ft) : db.facilities) as unknown as T;
  }
  if (rawPath === '/api/facilities' && method === 'POST') {
    const id = Math.max(0, ...db.facilities.map((x) => x.id)) + 1;
    const row: Facility = { id, code: `FAC-${100 + id}`, status: 'operational', is_simulated: true, ...body, updated_at: nowIso() };
    db.facilities.push(row);
    saveDB(db);
    return row as unknown as T;
  }
  const facMatch = rawPath.match(/^\/api\/facilities\/(\d+)$/);
  if (facMatch && method === 'DELETE') {
    db.facilities = db.facilities.filter((f) => f.id !== Number(facMatch[1]));
    saveDB(db);
    return undefined as unknown as T;
  }

  // Ambulances
  if (rawPath === '/api/ambulances') return db.ambulances as unknown as T;

  // Training
  if (rawPath === '/api/training/scenarios') return db.scenarios as unknown as T;
  const scMatch = rawPath.match(/^\/api\/training\/scenarios\/(.+)$/);
  if (scMatch) return db.scenarios.find((s) => s.slug === scMatch[1]) as unknown as T;
  if (rawPath === '/api/training/sessions' && method === 'GET') {
    const sid = params.get('scenario_id');
    return (sid ? db.sessions.filter((s) => s.scenario_id === Number(sid)) : db.sessions) as unknown as T;
  }
  if (rawPath === '/api/training/sessions' && method === 'POST') {
    const id = Math.max(0, ...db.sessions.map((x) => x.id)) + 1;
    const row: TrainingSession = { id, trainee_name: currentUser.full_name, status: 'completed', completed_at: nowIso(), ...body };
    db.sessions.unshift(row);
    saveDB(db);
    return row as unknown as T;
  }

  // Analytics
  if (rawPath === '/api/analytics/summary') {
    const tMap = { RED: 0, YELLOW: 0, GREEN: 0, BLACK: 0 };
    db.patients.forEach((p) => { tMap[p.triage_category]++; });
    const completed = db.missions.filter((m) => m.status === 'completed').length;
    const totalCap = db.facilities.reduce((s, f) => s + f.total_capacity, 0);
    const availCap = db.facilities.reduce((s, f) => s + f.available_capacity, 0);
    const ambActive = db.ambulances.filter((a) => ['en_route', 'on_scene', 'transporting'].includes(a.status)).length;
    const summary: AnalyticsSummary = {
      is_simulated: true,
      totals: {
        incidents: db.incidents.length,
        victims: db.patients.length,
        missions: db.missions.length,
        mission_completion_rate: db.missions.length ? Math.round((completed / db.missions.length) * 1000) / 10 : 0,
        training_sessions: db.sessions.length,
        avg_training_score: db.sessions.length ? Math.round((db.sessions.reduce((s, x) => s + x.score, 0) / db.sessions.length) * 10) / 10 : 0,
        facility_utilization_pct: totalCap ? Math.round(((totalCap - availCap) / totalCap) * 1000) / 10 : 0,
        ambulance_utilization_pct: db.ambulances.length ? Math.round((ambActive / db.ambulances.length) * 1000) / 10 : 0,
      },
      incidents_by_type: ['flood', 'earthquake', 'fire', 'mass_casualty'].map((t) => ({ name: t.replace('_', ' '), count: db.incidents.filter((i) => i.incident_type === t).length })),
      triage_distribution: [
        { name: 'RED (Immediate)', key: 'RED', count: tMap.RED, color: '#ef4444' },
        { name: 'YELLOW (Delayed)', key: 'YELLOW', count: tMap.YELLOW, color: '#eab308' },
        { name: 'GREEN (Minor)', key: 'GREEN', count: tMap.GREEN, color: '#22c55e' },
        { name: 'BLACK (Expectant)', key: 'BLACK', count: tMap.BLACK, color: '#64748b' },
      ],
      team_performance: db.teams.map((t) => ({ name: t.name, code: t.code, completed: t.missions_completed, members: t.member_count, availability: t.availability })),
      mission_status: ['assigned', 'en_route', 'in_progress', 'completed'].map((st) => ({ name: st.replace('_', ' '), count: db.missions.filter((m) => m.status === st).length })),
      training_by_scenario: db.scenarios.map((s) => {
        const list = db.sessions.filter((x) => x.scenario_id === s.id);
        return {
          name: s.title.split(' ').slice(0, 2).join(' '),
          avgScore: list.length ? Math.round(list.reduce((a, b) => a + b.score, 0) / list.length) : 0,
          avgAccuracy: list.length ? Math.round(list.reduce((a, b) => a + b.triage_accuracy, 0) / list.length) : 0,
          sessions: list.length,
        };
      }),
      resource_utilization: [
        { name: 'Hospital/Shelter Beds', used: Math.max(totalCap - availCap, 0), available: availCap },
        { name: 'Ambulance Fleet', used: ambActive, available: Math.max(db.ambulances.length - ambActive, 0) },
        { name: 'Rescue Teams', used: db.teams.filter((t) => t.availability === 'deployed').length, available: db.teams.filter((t) => t.availability === 'available').length },
      ],
    };
    return summary as unknown as T;
  }

  return [] as unknown as T;
}

export function exportDemoCsv() {
  const db = loadDB();
  const rows = [
    ['RescueSphere XR — Local Demo Export (SIMULATED DATA)'],
    [],
    ['Code', 'Patient', 'Age', 'Category', 'Status', 'Injury', 'Location'],
    ...db.patients.map((p) => [p.patient_code, p.full_name, String(p.age), p.triage_category, p.status, `"${p.injury_summary.replace(/"/g, '""')}"`, `"${p.location_label}"`]),
  ];
  const csv = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'rescuesphere-xr-local-demo.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
