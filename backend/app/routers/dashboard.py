from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import (
    Ambulance,
    DisasterIncident,
    EmergencyAlert,
    Facility,
    Patient,
    RescueMission,
    RescueTeam,
    TrainingSession,
)

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/overview")
def get_overview(db: Session = Depends(get_db)) -> dict:
    active_incidents = db.query(func.count(DisasterIncident.id)).filter(DisasterIncident.status == "active").scalar() or 0
    total_incidents = db.query(func.count(DisasterIncident.id)).scalar() or 0
    total_victims = db.query(func.count(Patient.id)).scalar() or 0
    awaiting_patients = db.query(func.count(Patient.id)).filter(Patient.status == "awaiting").scalar() or 0
    available_teams = db.query(func.count(RescueTeam.id)).filter(RescueTeam.availability == "available").scalar() or 0
    deployed_teams = db.query(func.count(RescueTeam.id)).filter(RescueTeam.availability == "deployed").scalar() or 0
    total_teams = db.query(func.count(RescueTeam.id)).scalar() or 0
    available_ambulances = db.query(func.count(Ambulance.id)).filter(Ambulance.status == "available").scalar() or 0
    total_ambulances = db.query(func.count(Ambulance.id)).scalar() or 0
    hospitals = db.query(func.count(Facility.id)).filter(Facility.facility_type.in_(["hospital", "medical_center"])).scalar() or 0
    shelters = db.query(func.count(Facility.id)).filter(Facility.facility_type.in_(["shelter", "relief_center"])).scalar() or 0
    active_missions = db.query(func.count(RescueMission.id)).filter(RescueMission.status.in_(["assigned", "en_route", "in_progress"])).scalar() or 0
    completed_sessions = db.query(func.count(TrainingSession.id)).scalar() or 0
    avg_score = db.query(func.avg(TrainingSession.score)).scalar() or 0.0

    triage_rows = db.query(Patient.triage_category, func.count(Patient.id)).group_by(Patient.triage_category).all()
    triage_counts = {"RED": 0, "YELLOW": 0, "GREEN": 0, "BLACK": 0}
    for cat, count in triage_rows:
        if cat in triage_counts:
            triage_counts[cat] = count

    severity_rows = db.query(DisasterIncident.severity, func.count(DisasterIncident.id)).group_by(DisasterIncident.severity).all()
    severity_counts = {"critical": 0, "high": 0, "moderate": 0, "low": 0}
    for sev, count in severity_rows:
        if sev in severity_counts:
            severity_counts[sev] = count

    recent_alerts = (
        db.query(EmergencyAlert)
        .order_by(EmergencyAlert.created_at.desc())
        .limit(5)
        .all()
    )

    recent_incidents = (
        db.query(DisasterIncident)
        .order_by(DisasterIncident.updated_at.desc())
        .limit(5)
        .all()
    )

    # Explicitly labeled simulated scenario weather — never misrepresented as live telemetry
    simulated_weather = {
        "source": "SIMULATED_SCENARIO_DATA",
        "is_live": False,
        "location": "Metro Bay Training Sector (Simulated)",
        "condition": "Heavy Rain & Gusts",
        "temperature_c": 24,
        "humidity_pct": 88,
        "wind_kmh": 42,
        "visibility_km": 3.4,
        "pressure_hpa": 996,
        "flood_risk": "Elevated",
        "forecast": [
            {"label": "+1h", "rain_mm": 18, "wind_kmh": 44},
            {"label": "+2h", "rain_mm": 24, "wind_kmh": 49},
            {"label": "+3h", "rain_mm": 15, "wind_kmh": 38},
            {"label": "+4h", "rain_mm": 9, "wind_kmh": 28},
            {"label": "+6h", "rain_mm": 4, "wind_kmh": 20},
        ],
    }

    return {
        "is_simulated_environment": True,
        "situation_status": "ELEVATED RESPONSE — MULTI-HAZARD DRILL",
        "kpis": {
            "active_incidents": active_incidents,
            "total_incidents": total_incidents,
            "total_victims": total_victims,
            "awaiting_patients": awaiting_patients,
            "available_teams": available_teams,
            "deployed_teams": deployed_teams,
            "total_teams": total_teams,
            "available_ambulances": available_ambulances,
            "total_ambulances": total_ambulances,
            "hospitals": hospitals,
            "shelters": shelters,
            "active_missions": active_missions,
            "completed_sessions": completed_sessions,
            "avg_training_score": round(float(avg_score), 1),
        },
        "triage_counts": triage_counts,
        "severity_counts": severity_counts,
        "weather": simulated_weather,
        "recent_alerts": [
            {
                "id": a.id,
                "code": a.code,
                "title": a.title,
                "message": a.message,
                "severity": a.severity,
                "alert_type": a.alert_type,
                "status": a.status,
                "location_name": a.location_name,
                "is_simulated": a.is_simulated,
                "created_at": a.created_at.isoformat(),
            }
            for a in recent_alerts
        ],
        "recent_incidents": [
            {
                "id": i.id,
                "code": i.code,
                "title": i.title,
                "incident_type": i.incident_type,
                "severity": i.severity,
                "status": i.status,
                "location_name": i.location_name,
                "affected_population": i.affected_population,
                "is_simulated": i.is_simulated,
            }
            for i in recent_incidents
        ],
    }
