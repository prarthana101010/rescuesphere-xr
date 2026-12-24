from __future__ import annotations

from datetime import datetime, timezone
from sqlalchemy import (
    Boolean,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(120), nullable=False)
    email: Mapped[str] = mapped_column(String(180), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[str] = mapped_column(String(40), nullable=False, default="trainee", index=True)
    # Allowed roles: admin, coordinator, medical_officer, rescue_member, trainee
    badge_number: Mapped[str | None] = mapped_column(String(50), nullable=True)
    organization: Mapped[str | None] = mapped_column(String(140), nullable=True)
    phone: Mapped[str | None] = mapped_column(String(40), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    notifications_enabled: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    preferred_units: Mapped[str] = mapped_column(String(20), default="metric", nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)


class DisasterIncident(Base):
    __tablename__ = "disaster_incidents"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    code: Mapped[str] = mapped_column(String(30), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(180), nullable=False)
    incident_type: Mapped[str] = mapped_column(String(40), nullable=False, index=True)
    # flood, earthquake, fire, mass_casualty, storm, hazmat
    severity: Mapped[str] = mapped_column(String(20), nullable=False, index=True)
    # critical, high, moderate, low
    status: Mapped[str] = mapped_column(String(30), nullable=False, default="active", index=True)
    # active, contained, monitoring, resolved
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    location_name: Mapped[str] = mapped_column(String(180), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    radius_meters: Mapped[int] = mapped_column(Integer, default=600, nullable=False)
    affected_population: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    reported_by_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    patients: Mapped[list["Patient"]] = relationship("Patient", back_populates="incident")
    missions: Mapped[list["RescueMission"]] = relationship("RescueMission", back_populates="incident")


class Patient(Base):
    __tablename__ = "patients"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    patient_code: Mapped[str] = mapped_column(String(40), unique=True, index=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(140), nullable=False)
    age: Mapped[int] = mapped_column(Integer, nullable=False)
    gender: Mapped[str] = mapped_column(String(30), default="unspecified", nullable=False)
    incident_id: Mapped[int | None] = mapped_column(ForeignKey("disaster_incidents.id", ondelete="SET NULL"), nullable=True)
    injury_summary: Mapped[str] = mapped_column(Text, nullable=False)
    # Vital signs
    respiratory_rate: Mapped[int | None] = mapped_column(Integer, nullable=True)  # breaths/min
    heart_rate: Mapped[int | None] = mapped_column(Integer, nullable=True)        # bpm
    blood_pressure: Mapped[str | None] = mapped_column(String(20), nullable=True)
    spo2: Mapped[int | None] = mapped_column(Integer, nullable=True)              # %
    capillary_refill_sec: Mapped[float | None] = mapped_column(Float, nullable=True)
    mental_status: Mapped[str] = mapped_column(String(40), default="alert", nullable=False)
    # alert, verbal, pain, unresponsive (AVPU)
    can_walk: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    medical_observations: Mapped[str] = mapped_column(Text, default="", nullable=False)
    triage_category: Mapped[str] = mapped_column(String(15), nullable=False, index=True)
    # RED, YELLOW, GREEN, BLACK
    triage_protocol: Mapped[str] = mapped_column(String(40), default="START (Personnel Verified)", nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="awaiting", nullable=False, index=True)
    # awaiting, in_treatment, transported, stabilized, deceased
    location_label: Mapped[str] = mapped_column(String(140), default="Staging Zone", nullable=False)
    assigned_facility_id: Mapped[int | None] = mapped_column(ForeignKey("facilities.id", ondelete="SET NULL"), nullable=True)
    triaged_by_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    triaged_by_name: Mapped[str] = mapped_column(String(120), default="Duty Medical Officer", nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    incident: Mapped[DisasterIncident | None] = relationship("DisasterIncident", back_populates="patients")
    facility: Mapped["Facility | None"] = relationship("Facility")


class RescueTeam(Base):
    __tablename__ = "rescue_teams"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    code: Mapped[str] = mapped_column(String(30), unique=True, index=True, nullable=False)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    specialty: Mapped[str] = mapped_column(String(60), nullable=False)
    # Swift Water Rescue, USAR Collapse, Fire Suppression, Field Medical, Evacuation Support
    leader_name: Mapped[str] = mapped_column(String(120), nullable=False)
    contact_radio: Mapped[str] = mapped_column(String(50), default="CH-01", nullable=False)
    member_count: Mapped[int] = mapped_column(Integer, default=4, nullable=False)
    members_json: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    availability: Mapped[str] = mapped_column(String(30), default="available", nullable=False, index=True)
    # available, deployed, standby, off_duty
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    equipment_notes: Mapped[str] = mapped_column(Text, default="", nullable=False)
    missions_completed: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    missions: Mapped[list["RescueMission"]] = relationship("RescueMission", back_populates="team")


class RescueMission(Base):
    __tablename__ = "rescue_missions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    code: Mapped[str] = mapped_column(String(30), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    description: Mapped[str] = mapped_column(Text, default="", nullable=False)
    priority: Mapped[str] = mapped_column(String(20), default="high", nullable=False, index=True)
    # critical, high, medium, low
    status: Mapped[str] = mapped_column(String(30), default="assigned", nullable=False, index=True)
    # assigned, en_route, in_progress, completed, cancelled
    progress_percent: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    location_name: Mapped[str] = mapped_column(String(160), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    team_id: Mapped[int | None] = mapped_column(ForeignKey("rescue_teams.id", ondelete="SET NULL"), nullable=True)
    incident_id: Mapped[int | None] = mapped_column(ForeignKey("disaster_incidents.id", ondelete="SET NULL"), nullable=True)
    assigned_by_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    latest_update: Mapped[str] = mapped_column(Text, default="Mission created and queued for dispatch.", nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)

    team: Mapped[RescueTeam | None] = relationship("RescueTeam", back_populates="missions")
    incident: Mapped[DisasterIncident | None] = relationship("DisasterIncident", back_populates="missions")


class CommMessage(Base):
    __tablename__ = "comm_messages"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    channel: Mapped[str] = mapped_column(String(50), default="global-command", nullable=False, index=True)
    sender_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    sender_name: Mapped[str] = mapped_column(String(120), nullable=False)
    sender_role: Mapped[str] = mapped_column(String(40), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    priority: Mapped[str] = mapped_column(String(20), default="normal", nullable=False)
    # normal, urgent, critical
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)


class EmergencyAlert(Base):
    __tablename__ = "emergency_alerts"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    code: Mapped[str] = mapped_column(String(30), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(180), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    alert_type: Mapped[str] = mapped_column(String(40), default="incident", nullable=False)
    # sos, flood_warning, seismic, fire, medical_surge, evacuation, incident
    severity: Mapped[str] = mapped_column(String(20), default="high", nullable=False, index=True)
    # critical, high, moderate, info
    status: Mapped[str] = mapped_column(String(30), default="active", nullable=False, index=True)
    # active, acknowledged, dispatched, resolved
    source_label: Mapped[str] = mapped_column(String(60), default="SIMULATED_DEMO", nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    location_name: Mapped[str] = mapped_column(String(160), default="Command Sector", nullable=False)
    latitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    longitude: Mapped[float | None] = mapped_column(Float, nullable=True)
    contact_number: Mapped[str | None] = mapped_column(String(50), nullable=True)
    created_by_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True)
    created_by_name: Mapped[str] = mapped_column(String(120), default="Emergency Command", nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)


class Facility(Base):
    __tablename__ = "facilities"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    code: Mapped[str] = mapped_column(String(30), unique=True, index=True, nullable=False)
    name: Mapped[str] = mapped_column(String(160), nullable=False)
    facility_type: Mapped[str] = mapped_column(String(40), nullable=False, index=True)
    # hospital, medical_center, shelter, relief_center
    address: Mapped[str] = mapped_column(String(240), nullable=False)
    phone: Mapped[str] = mapped_column(String(60), nullable=False)
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    total_capacity: Mapped[int] = mapped_column(Integer, default=100, nullable=False)
    available_capacity: Mapped[int] = mapped_column(Integer, default=40, nullable=False)
    icu_beds_available: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    resources_json: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="operational", nullable=False)
    # operational, limited, full, offline
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)


class Ambulance(Base):
    __tablename__ = "ambulances"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    call_sign: Mapped[str] = mapped_column(String(40), unique=True, index=True, nullable=False)
    unit_type: Mapped[str] = mapped_column(String(40), default="ALS", nullable=False)
    # ALS, BLS, Mobile ICU, Air Support
    status: Mapped[str] = mapped_column(String(30), default="available", nullable=False, index=True)
    # available, en_route, on_scene, transporting, maintenance
    latitude: Mapped[float] = mapped_column(Float, nullable=False)
    longitude: Mapped[float] = mapped_column(Float, nullable=False)
    assigned_crew: Mapped[str] = mapped_column(String(140), default="Crew Standby", nullable=False)
    current_destination: Mapped[str] = mapped_column(String(160), default="Base Station", nullable=False)
    is_simulated: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False)


class TrainingScenario(Base):
    __tablename__ = "training_scenarios"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(60), unique=True, index=True, nullable=False)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    scenario_type: Mapped[str] = mapped_column(String(40), nullable=False)
    # flood, earthquake, fire, mass_casualty
    difficulty: Mapped[str] = mapped_column(String(30), default="Intermediate", nullable=False)
    duration_minutes: Mapped[int] = mapped_column(Integer, default=15, nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    protocol_notes: Mapped[str] = mapped_column(Text, default="", nullable=False)
    objectives_json: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    victim_count: Mapped[int] = mapped_column(Integer, default=4, nullable=False)
    accent_color: Mapped[str] = mapped_column(String(20), default="#38bdf8", nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    sessions: Mapped[list["TrainingSession"]] = relationship("TrainingSession", back_populates="scenario")


class TrainingSession(Base):
    __tablename__ = "training_sessions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    scenario_id: Mapped[int] = mapped_column(ForeignKey("training_scenarios.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    trainee_name: Mapped[str] = mapped_column(String(120), nullable=False)
    mode: Mapped[str] = mapped_column(String(30), default="desktop_3d", nullable=False)
    # desktop_3d, webxr_vr
    score: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    max_score: Mapped[int] = mapped_column(Integer, default=100, nullable=False)
    elapsed_seconds: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    triage_accuracy: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    completed_objectives_json: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    triage_results_json: Mapped[list] = mapped_column(JSON, default=list, nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="completed", nullable=False)
    completed_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    scenario: Mapped[TrainingScenario] = relationship("TrainingScenario", back_populates="sessions")
