"""Initial RescueSphere XR PostgreSQL schema

Revision ID: 0001_initial_schema
Revises:
Create Date: 2026-12-21
"""
from __future__ import annotations

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0001_initial_schema"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "users",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("full_name", sa.String(length=120), nullable=False),
        sa.Column("email", sa.String(length=180), nullable=False),
        sa.Column("hashed_password", sa.String(length=255), nullable=False),
        sa.Column("role", sa.String(length=40), nullable=False, server_default="trainee"),
        sa.Column("badge_number", sa.String(length=50), nullable=True),
        sa.Column("organization", sa.String(length=140), nullable=True),
        sa.Column("phone", sa.String(length=40), nullable=True),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("notifications_enabled", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("preferred_units", sa.String(length=20), nullable=False, server_default="metric"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_users_id", "users", ["id"])
    op.create_index("ix_users_email", "users", ["email"], unique=True)
    op.create_index("ix_users_role", "users", ["role"])

    op.create_table(
        "facilities",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("code", sa.String(length=30), nullable=False),
        sa.Column("name", sa.String(length=160), nullable=False),
        sa.Column("facility_type", sa.String(length=40), nullable=False),
        sa.Column("address", sa.String(length=240), nullable=False),
        sa.Column("phone", sa.String(length=60), nullable=False),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("total_capacity", sa.Integer(), nullable=False, server_default="100"),
        sa.Column("available_capacity", sa.Integer(), nullable=False, server_default="40"),
        sa.Column("icu_beds_available", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("resources_json", sa.JSON(), nullable=False),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="operational"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_facilities_id", "facilities", ["id"])
    op.create_index("ix_facilities_code", "facilities", ["code"], unique=True)
    op.create_index("ix_facilities_facility_type", "facilities", ["facility_type"])

    op.create_table(
        "disaster_incidents",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("code", sa.String(length=30), nullable=False),
        sa.Column("title", sa.String(length=180), nullable=False),
        sa.Column("incident_type", sa.String(length=40), nullable=False),
        sa.Column("severity", sa.String(length=20), nullable=False),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="active"),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("location_name", sa.String(length=180), nullable=False),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("radius_meters", sa.Integer(), nullable=False, server_default="600"),
        sa.Column("affected_population", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("reported_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_disaster_incidents_id", "disaster_incidents", ["id"])
    op.create_index("ix_disaster_incidents_code", "disaster_incidents", ["code"], unique=True)
    op.create_index("ix_disaster_incidents_incident_type", "disaster_incidents", ["incident_type"])
    op.create_index("ix_disaster_incidents_severity", "disaster_incidents", ["severity"])
    op.create_index("ix_disaster_incidents_status", "disaster_incidents", ["status"])

    op.create_table(
        "patients",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("patient_code", sa.String(length=40), nullable=False),
        sa.Column("full_name", sa.String(length=140), nullable=False),
        sa.Column("age", sa.Integer(), nullable=False),
        sa.Column("gender", sa.String(length=30), nullable=False, server_default="unspecified"),
        sa.Column("incident_id", sa.Integer(), sa.ForeignKey("disaster_incidents.id", ondelete="SET NULL"), nullable=True),
        sa.Column("injury_summary", sa.Text(), nullable=False),
        sa.Column("respiratory_rate", sa.Integer(), nullable=True),
        sa.Column("heart_rate", sa.Integer(), nullable=True),
        sa.Column("blood_pressure", sa.String(length=20), nullable=True),
        sa.Column("spo2", sa.Integer(), nullable=True),
        sa.Column("capillary_refill_sec", sa.Float(), nullable=True),
        sa.Column("mental_status", sa.String(length=40), nullable=False, server_default="alert"),
        sa.Column("can_walk", sa.Boolean(), nullable=False, server_default=sa.text("false")),
        sa.Column("medical_observations", sa.Text(), nullable=False, server_default=""),
        sa.Column("triage_category", sa.String(length=15), nullable=False),
        sa.Column("triage_protocol", sa.String(length=40), nullable=False, server_default="START (Personnel Verified)"),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="awaiting"),
        sa.Column("location_label", sa.String(length=140), nullable=False, server_default="Staging Zone"),
        sa.Column("assigned_facility_id", sa.Integer(), sa.ForeignKey("facilities.id", ondelete="SET NULL"), nullable=True),
        sa.Column("triaged_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("triaged_by_name", sa.String(length=120), nullable=False, server_default="Duty Medical Officer"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_patients_id", "patients", ["id"])
    op.create_index("ix_patients_patient_code", "patients", ["patient_code"], unique=True)
    op.create_index("ix_patients_triage_category", "patients", ["triage_category"])
    op.create_index("ix_patients_status", "patients", ["status"])

    op.create_table(
        "rescue_teams",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("code", sa.String(length=30), nullable=False),
        sa.Column("name", sa.String(length=120), nullable=False),
        sa.Column("specialty", sa.String(length=60), nullable=False),
        sa.Column("leader_name", sa.String(length=120), nullable=False),
        sa.Column("contact_radio", sa.String(length=50), nullable=False, server_default="CH-01"),
        sa.Column("member_count", sa.Integer(), nullable=False, server_default="4"),
        sa.Column("members_json", sa.JSON(), nullable=False),
        sa.Column("availability", sa.String(length=30), nullable=False, server_default="available"),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("equipment_notes", sa.Text(), nullable=False, server_default=""),
        sa.Column("missions_completed", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_rescue_teams_id", "rescue_teams", ["id"])
    op.create_index("ix_rescue_teams_code", "rescue_teams", ["code"], unique=True)
    op.create_index("ix_rescue_teams_availability", "rescue_teams", ["availability"])

    op.create_table(
        "rescue_missions",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("code", sa.String(length=30), nullable=False),
        sa.Column("title", sa.String(length=160), nullable=False),
        sa.Column("description", sa.Text(), nullable=False, server_default=""),
        sa.Column("priority", sa.String(length=20), nullable=False, server_default="high"),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="assigned"),
        sa.Column("progress_percent", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("location_name", sa.String(length=160), nullable=False),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("team_id", sa.Integer(), sa.ForeignKey("rescue_teams.id", ondelete="SET NULL"), nullable=True),
        sa.Column("incident_id", sa.Integer(), sa.ForeignKey("disaster_incidents.id", ondelete="SET NULL"), nullable=True),
        sa.Column("assigned_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("latest_update", sa.Text(), nullable=False, server_default=""),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_rescue_missions_id", "rescue_missions", ["id"])
    op.create_index("ix_rescue_missions_code", "rescue_missions", ["code"], unique=True)
    op.create_index("ix_rescue_missions_priority", "rescue_missions", ["priority"])
    op.create_index("ix_rescue_missions_status", "rescue_missions", ["status"])

    op.create_table(
        "comm_messages",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("channel", sa.String(length=50), nullable=False, server_default="global-command"),
        sa.Column("sender_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("sender_name", sa.String(length=120), nullable=False),
        sa.Column("sender_role", sa.String(length=40), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("priority", sa.String(length=20), nullable=False, server_default="normal"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_comm_messages_id", "comm_messages", ["id"])
    op.create_index("ix_comm_messages_channel", "comm_messages", ["channel"])

    op.create_table(
        "emergency_alerts",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("code", sa.String(length=30), nullable=False),
        sa.Column("title", sa.String(length=180), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("alert_type", sa.String(length=40), nullable=False, server_default="incident"),
        sa.Column("severity", sa.String(length=20), nullable=False, server_default="high"),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="active"),
        sa.Column("source_label", sa.String(length=60), nullable=False, server_default="SIMULATED_DEMO"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("location_name", sa.String(length=160), nullable=False, server_default="Command Sector"),
        sa.Column("latitude", sa.Float(), nullable=True),
        sa.Column("longitude", sa.Float(), nullable=True),
        sa.Column("contact_number", sa.String(length=50), nullable=True),
        sa.Column("created_by_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_by_name", sa.String(length=120), nullable=False, server_default="Emergency Command"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_emergency_alerts_id", "emergency_alerts", ["id"])
    op.create_index("ix_emergency_alerts_code", "emergency_alerts", ["code"], unique=True)
    op.create_index("ix_emergency_alerts_severity", "emergency_alerts", ["severity"])
    op.create_index("ix_emergency_alerts_status", "emergency_alerts", ["status"])

    op.create_table(
        "ambulances",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("call_sign", sa.String(length=40), nullable=False),
        sa.Column("unit_type", sa.String(length=40), nullable=False, server_default="ALS"),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="available"),
        sa.Column("latitude", sa.Float(), nullable=False),
        sa.Column("longitude", sa.Float(), nullable=False),
        sa.Column("assigned_crew", sa.String(length=140), nullable=False, server_default="Crew Standby"),
        sa.Column("current_destination", sa.String(length=160), nullable=False, server_default="Base Station"),
        sa.Column("is_simulated", sa.Boolean(), nullable=False, server_default=sa.text("true")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_ambulances_id", "ambulances", ["id"])
    op.create_index("ix_ambulances_call_sign", "ambulances", ["call_sign"], unique=True)
    op.create_index("ix_ambulances_status", "ambulances", ["status"])

    op.create_table(
        "training_scenarios",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("slug", sa.String(length=60), nullable=False),
        sa.Column("title", sa.String(length=160), nullable=False),
        sa.Column("scenario_type", sa.String(length=40), nullable=False),
        sa.Column("difficulty", sa.String(length=30), nullable=False, server_default="Intermediate"),
        sa.Column("duration_minutes", sa.Integer(), nullable=False, server_default="15"),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("protocol_notes", sa.Text(), nullable=False, server_default=""),
        sa.Column("objectives_json", sa.JSON(), nullable=False),
        sa.Column("victim_count", sa.Integer(), nullable=False, server_default="4"),
        sa.Column("accent_color", sa.String(length=20), nullable=False, server_default="#38bdf8"),
        sa.Column("is_active", sa.Boolean(), nullable=False, server_default=sa.text("true")),
    )
    op.create_index("ix_training_scenarios_id", "training_scenarios", ["id"])
    op.create_index("ix_training_scenarios_slug", "training_scenarios", ["slug"], unique=True)

    op.create_table(
        "training_sessions",
        sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
        sa.Column("scenario_id", sa.Integer(), sa.ForeignKey("training_scenarios.id", ondelete="CASCADE"), nullable=False),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id", ondelete="SET NULL"), nullable=True),
        sa.Column("trainee_name", sa.String(length=120), nullable=False),
        sa.Column("mode", sa.String(length=30), nullable=False, server_default="desktop_3d"),
        sa.Column("score", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("max_score", sa.Integer(), nullable=False, server_default="100"),
        sa.Column("elapsed_seconds", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("triage_accuracy", sa.Float(), nullable=False, server_default="0.0"),
        sa.Column("completed_objectives_json", sa.JSON(), nullable=False),
        sa.Column("triage_results_json", sa.JSON(), nullable=False),
        sa.Column("status", sa.String(length=30), nullable=False, server_default="completed"),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
    )
    op.create_index("ix_training_sessions_id", "training_sessions", ["id"])
    op.create_index("ix_training_sessions_scenario_id", "training_sessions", ["scenario_id"])
    op.create_index("ix_training_sessions_user_id", "training_sessions", ["user_id"])


def downgrade() -> None:
    op.drop_table("training_sessions")
    op.drop_table("training_scenarios")
    op.drop_table("ambulances")
    op.drop_table("emergency_alerts")
    op.drop_table("comm_messages")
    op.drop_table("rescue_missions")
    op.drop_table("rescue_teams")
    op.drop_table("patients")
    op.drop_table("disaster_incidents")
    op.drop_table("facilities")
    op.drop_table("users")
