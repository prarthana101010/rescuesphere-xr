from __future__ import annotations

from datetime import datetime
from typing import Any, List, Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field

RoleType = Literal["admin", "coordinator", "medical_officer", "rescue_member", "trainee"]
TriageCategory = Literal["RED", "YELLOW", "GREEN", "BLACK"]
SeverityType = Literal["critical", "high", "moderate", "low"]


# ── Auth & Users ─────────────────────────────────────────────
class UserRegister(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)
    role: RoleType = "trainee"
    badge_number: Optional[str] = None
    organization: Optional[str] = None
    phone: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=120)
    badge_number: Optional[str] = None
    organization: Optional[str] = None
    phone: Optional[str] = None
    notifications_enabled: Optional[bool] = None
    preferred_units: Optional[Literal["metric", "imperial"]] = None


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    email: str
    role: str
    badge_number: Optional[str] = None
    organization: Optional[str] = None
    phone: Optional[str] = None
    is_active: bool
    notifications_enabled: bool
    preferred_units: str
    created_at: datetime


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


# ── Incidents ────────────────────────────────────────────────
class IncidentCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=180)
    incident_type: Literal["flood", "earthquake", "fire", "mass_casualty", "storm", "hazmat"]
    severity: SeverityType = "high"
    status: Literal["active", "contained", "monitoring", "resolved"] = "active"
    description: str = ""
    location_name: str = Field(..., min_length=2, max_length=180)
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    radius_meters: int = Field(default=600, ge=50, le=50000)
    affected_population: int = Field(default=0, ge=0)
    is_simulated: bool = True


class IncidentUpdate(BaseModel):
    title: Optional[str] = None
    severity: Optional[SeverityType] = None
    status: Optional[Literal["active", "contained", "monitoring", "resolved"]] = None
    description: Optional[str] = None
    affected_population: Optional[int] = Field(None, ge=0)
    radius_meters: Optional[int] = Field(None, ge=50, le=50000)


class IncidentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    title: str
    incident_type: str
    severity: str
    status: str
    description: str
    location_name: str
    latitude: float
    longitude: float
    radius_meters: int
    affected_population: int
    is_simulated: bool
    created_at: datetime
    updated_at: datetime


# ── Patients / Triage ────────────────────────────────────────
class PatientCreate(BaseModel):
    patient_code: Optional[str] = None
    full_name: str = Field(..., min_length=1, max_length=140)
    age: int = Field(..., ge=0, le=130)
    gender: str = "unspecified"
    incident_id: Optional[int] = None
    injury_summary: str = Field(..., min_length=2)
    respiratory_rate: Optional[int] = Field(None, ge=0, le=100)
    heart_rate: Optional[int] = Field(None, ge=0, le=260)
    blood_pressure: Optional[str] = None
    spo2: Optional[int] = Field(None, ge=0, le=100)
    capillary_refill_sec: Optional[float] = Field(None, ge=0, le=20)
    mental_status: Literal["alert", "verbal", "pain", "unresponsive"] = "alert"
    can_walk: bool = False
    medical_observations: str = ""
    triage_category: TriageCategory
    triage_protocol: str = "START (Personnel Verified)"
    status: Literal["awaiting", "in_treatment", "transported", "stabilized", "deceased"] = "awaiting"
    location_label: str = "Staging Zone"
    assigned_facility_id: Optional[int] = None
    is_simulated: bool = True


class PatientUpdate(BaseModel):
    full_name: Optional[str] = None
    age: Optional[int] = Field(None, ge=0, le=130)
    injury_summary: Optional[str] = None
    respiratory_rate: Optional[int] = Field(None, ge=0, le=100)
    heart_rate: Optional[int] = Field(None, ge=0, le=260)
    blood_pressure: Optional[str] = None
    spo2: Optional[int] = Field(None, ge=0, le=100)
    capillary_refill_sec: Optional[float] = Field(None, ge=0, le=20)
    mental_status: Optional[Literal["alert", "verbal", "pain", "unresponsive"]] = None
    can_walk: Optional[bool] = None
    medical_observations: Optional[str] = None
    triage_category: Optional[TriageCategory] = None
    status: Optional[Literal["awaiting", "in_treatment", "transported", "stabilized", "deceased"]] = None
    location_label: Optional[str] = None
    assigned_facility_id: Optional[int] = None


class PatientOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_code: str
    full_name: str
    age: int
    gender: str
    incident_id: Optional[int]
    injury_summary: str
    respiratory_rate: Optional[int]
    heart_rate: Optional[int]
    blood_pressure: Optional[str]
    spo2: Optional[int]
    capillary_refill_sec: Optional[float]
    mental_status: str
    can_walk: bool
    medical_observations: str
    triage_category: str
    triage_protocol: str
    status: str
    location_label: str
    assigned_facility_id: Optional[int]
    triaged_by_name: str
    is_simulated: bool
    created_at: datetime
    updated_at: datetime


# ── Rescue Teams & Missions ──────────────────────────────────
class TeamCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    specialty: str = Field(..., min_length=2, max_length=60)
    leader_name: str = Field(..., min_length=2, max_length=120)
    contact_radio: str = "CH-01"
    member_count: int = Field(default=4, ge=1, le=50)
    members_json: List[dict[str, Any]] = Field(default_factory=list)
    availability: Literal["available", "deployed", "standby", "off_duty"] = "available"
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    equipment_notes: str = ""
    is_simulated: bool = True


class TeamUpdate(BaseModel):
    name: Optional[str] = None
    specialty: Optional[str] = None
    leader_name: Optional[str] = None
    contact_radio: Optional[str] = None
    member_count: Optional[int] = Field(None, ge=1, le=50)
    members_json: Optional[List[dict[str, Any]]] = None
    availability: Optional[Literal["available", "deployed", "standby", "off_duty"]] = None
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)
    equipment_notes: Optional[str] = None


class TeamOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    name: str
    specialty: str
    leader_name: str
    contact_radio: str
    member_count: int
    members_json: List[dict[str, Any]]
    availability: str
    latitude: float
    longitude: float
    equipment_notes: str
    missions_completed: int
    is_simulated: bool
    updated_at: datetime


class MissionCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=160)
    description: str = ""
    priority: Literal["critical", "high", "medium", "low"] = "high"
    location_name: str = Field(..., min_length=2, max_length=160)
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    team_id: Optional[int] = None
    incident_id: Optional[int] = None
    is_simulated: bool = True


class MissionUpdate(BaseModel):
    status: Optional[Literal["assigned", "en_route", "in_progress", "completed", "cancelled"]] = None
    progress_percent: Optional[int] = Field(None, ge=0, le=100)
    priority: Optional[Literal["critical", "high", "medium", "low"]] = None
    team_id: Optional[int] = None
    latest_update: Optional[str] = None


class MissionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    title: str
    description: str
    priority: str
    status: str
    progress_percent: int
    location_name: str
    latitude: float
    longitude: float
    team_id: Optional[int]
    incident_id: Optional[int]
    latest_update: str
    is_simulated: bool
    created_at: datetime
    updated_at: datetime


class CommMessageCreate(BaseModel):
    channel: str = "global-command"
    message: str = Field(..., min_length=1, max_length=1000)
    priority: Literal["normal", "urgent", "critical"] = "normal"


class CommMessageOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    channel: str
    sender_name: str
    sender_role: str
    message: str
    priority: str
    created_at: datetime


# ── Alerts & SOS ─────────────────────────────────────────────
class AlertCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=180)
    message: str = Field(..., min_length=3)
    alert_type: Literal["sos", "flood_warning", "seismic", "fire", "medical_surge", "evacuation", "incident"] = "incident"
    severity: Literal["critical", "high", "moderate", "info"] = "high"
    location_name: str = "Command Sector"
    latitude: Optional[float] = Field(None, ge=-90, le=90)
    longitude: Optional[float] = Field(None, ge=-180, le=180)
    contact_number: Optional[str] = None
    is_simulated: bool = True


class AlertUpdate(BaseModel):
    status: Literal["active", "acknowledged", "dispatched", "resolved"]


class AlertOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    title: str
    message: str
    alert_type: str
    severity: str
    status: str
    source_label: str
    is_simulated: bool
    location_name: str
    latitude: Optional[float]
    longitude: Optional[float]
    contact_number: Optional[str]
    created_by_name: str
    created_at: datetime


# ── Facilities ───────────────────────────────────────────────
class FacilityCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=160)
    facility_type: Literal["hospital", "medical_center", "shelter", "relief_center"]
    address: str = Field(..., min_length=3, max_length=240)
    phone: str = Field(..., min_length=3, max_length=60)
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    total_capacity: int = Field(default=100, ge=1)
    available_capacity: int = Field(default=40, ge=0)
    icu_beds_available: int = Field(default=0, ge=0)
    resources_json: List[str] = Field(default_factory=list)
    status: Literal["operational", "limited", "full", "offline"] = "operational"
    is_simulated: bool = True


class FacilityUpdate(BaseModel):
    name: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    total_capacity: Optional[int] = Field(None, ge=1)
    available_capacity: Optional[int] = Field(None, ge=0)
    icu_beds_available: Optional[int] = Field(None, ge=0)
    resources_json: Optional[List[str]] = None
    status: Optional[Literal["operational", "limited", "full", "offline"]] = None


class FacilityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    name: str
    facility_type: str
    address: str
    phone: str
    latitude: float
    longitude: float
    total_capacity: int
    available_capacity: int
    icu_beds_available: int
    resources_json: List[str]
    status: str
    is_simulated: bool
    updated_at: datetime


# ── Ambulances ───────────────────────────────────────────────
class AmbulanceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    call_sign: str
    unit_type: str
    status: str
    latitude: float
    longitude: float
    assigned_crew: str
    current_destination: str
    is_simulated: bool
    updated_at: datetime


# ── XR Training ──────────────────────────────────────────────
class ScenarioOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    slug: str
    title: str
    scenario_type: str
    difficulty: str
    duration_minutes: int
    summary: str
    protocol_notes: str
    objectives_json: List[dict[str, Any]]
    victim_count: int
    accent_color: str


class TrainingSessionCreate(BaseModel):
    scenario_id: int
    mode: Literal["desktop_3d", "webxr_vr"] = "desktop_3d"
    score: int = Field(..., ge=0, le=100)
    max_score: int = Field(default=100, ge=1)
    elapsed_seconds: int = Field(..., ge=0)
    triage_accuracy: float = Field(..., ge=0, le=100)
    completed_objectives_json: List[str] = Field(default_factory=list)
    triage_results_json: List[dict[str, Any]] = Field(default_factory=list)


class TrainingSessionOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    scenario_id: int
    trainee_name: str
    mode: str
    score: int
    max_score: int
    elapsed_seconds: int
    triage_accuracy: float
    completed_objectives_json: List[str]
    triage_results_json: List[dict[str, Any]]
    status: str
    completed_at: datetime
