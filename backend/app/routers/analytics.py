from __future__ import annotations

import csv
import io
from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import (
    Ambulance,
    DisasterIncident,
    Facility,
    Patient,
    RescueMission,
    RescueTeam,
    TrainingScenario,
    TrainingSession,
)

router = APIRouter(prefix="/api/analytics", tags=["Analytics & Reports"])


@router.get("/summary")
def analytics_summary(db: Session = Depends(get_db)) -> dict:
    # Incidents by type
    type_rows = db.query(DisasterIncident.incident_type, func.count(DisasterIncident.id)).group_by(DisasterIncident.incident_type).all()
    incidents_by_type = [{"name": t.replace("_", " ").title(), "count": c} for t, c in type_rows]

    # Triage distribution
    triage_rows = db.query(Patient.triage_category, func.count(Patient.id)).group_by(Patient.triage_category).all()
    triage_map = {"RED": 0, "YELLOW": 0, "GREEN": 0, "BLACK": 0}
    for cat, count in triage_rows:
        if cat in triage_map:
            triage_map[cat] = count
    triage_distribution = [
        {"name": "RED (Immediate)", "key": "RED", "count": triage_map["RED"], "color": "#ef4444"},
        {"name": "YELLOW (Delayed)", "key": "YELLOW", "count": triage_map["YELLOW"], "color": "#eab308"},
        {"name": "GREEN (Minor)", "key": "GREEN", "count": triage_map["GREEN"], "color": "#22c55e"},
        {"name": "BLACK (Expectant)", "key": "BLACK", "count": triage_map["BLACK"], "color": "#64748b"},
    ]

    # Team performance
    teams = db.query(RescueTeam).order_by(RescueTeam.missions_completed.desc()).all()
    team_performance = [
        {
            "name": t.name,
            "code": t.code,
            "completed": t.missions_completed,
            "members": t.member_count,
            "availability": t.availability,
        }
        for t in teams
    ]

    # Mission statuses
    total_missions = db.query(func.count(RescueMission.id)).scalar() or 0
    completed_missions = db.query(func.count(RescueMission.id)).filter(RescueMission.status == "completed").scalar() or 0
    completion_rate = round((completed_missions / total_missions) * 100, 1) if total_missions else 0.0

    mission_rows = db.query(RescueMission.status, func.count(RescueMission.id)).group_by(RescueMission.status).all()
    mission_status = [{"name": s.replace("_", " ").title(), "count": c} for s, c in mission_rows]

    # Training scores by scenario
    scenarios = db.query(TrainingScenario).all()
    training_by_scenario = []
    for s in scenarios:
        avg_sc = db.query(func.avg(TrainingSession.score)).filter(TrainingSession.scenario_id == s.id).scalar() or 0.0
        avg_acc = db.query(func.avg(TrainingSession.triage_accuracy)).filter(TrainingSession.scenario_id == s.id).scalar() or 0.0
        cnt = db.query(func.count(TrainingSession.id)).filter(TrainingSession.scenario_id == s.id).scalar() or 0
        training_by_scenario.append({
            "name": s.title.split(" ")[0] + " " + (s.title.split(" ")[1] if len(s.title.split(" ")) > 1 else ""),
            "avgScore": round(float(avg_sc), 1),
            "avgAccuracy": round(float(avg_acc), 1),
            "sessions": cnt,
        })

    # Resource utilization
    facilities = db.query(Facility).all()
    total_cap = sum(f.total_capacity for f in facilities)
    avail_cap = sum(f.available_capacity for f in facilities)
    used_cap = max(total_cap - avail_cap, 0)
    ambulances = db.query(Ambulance).all()
    amb_active = sum(1 for a in ambulances if a.status in ("en_route", "on_scene", "transporting"))

    return {
        "is_simulated": True,
        "totals": {
            "incidents": db.query(func.count(DisasterIncident.id)).scalar() or 0,
            "victims": db.query(func.count(Patient.id)).scalar() or 0,
            "missions": total_missions,
            "mission_completion_rate": completion_rate,
            "training_sessions": db.query(func.count(TrainingSession.id)).scalar() or 0,
            "avg_training_score": round(float(db.query(func.avg(TrainingSession.score)).scalar() or 0.0), 1),
            "facility_utilization_pct": round((used_cap / total_cap) * 100, 1) if total_cap else 0.0,
            "ambulance_utilization_pct": round((amb_active / len(ambulances)) * 100, 1) if ambulances else 0.0,
        },
        "incidents_by_type": incidents_by_type,
        "triage_distribution": triage_distribution,
        "team_performance": team_performance,
        "mission_status": mission_status,
        "training_by_scenario": training_by_scenario,
        "resource_utilization": [
            {"name": "Hospital/Shelter Beds", "used": used_cap, "available": avail_cap},
            {"name": "Ambulance Fleet", "used": amb_active, "available": max(len(ambulances) - amb_active, 0)},
            {
                "name": "Rescue Teams",
                "used": sum(1 for t in teams if t.availability == "deployed"),
                "available": sum(1 for t in teams if t.availability == "available"),
            },
        ],
    }


@router.get("/export/csv")
def export_csv(db: Session = Depends(get_db)) -> StreamingResponse:
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["RescueSphere XR — Disaster Response & Triage Report (SIMULATED DEMO DATA)"])
    writer.writerow(["Generated UTC", datetime.now(timezone.utc).isoformat()])
    writer.writerow([])

    writer.writerow(["--- TRIAGE PATIENTS ---"])
    writer.writerow(["Code", "Name", "Age", "Category", "Status", "Injury", "Resp Rate", "Heart Rate", "SpO2", "Location", "Triaged By"])
    for p in db.query(Patient).order_by(Patient.triage_category, Patient.id).all():
        writer.writerow([
            p.patient_code, p.full_name, p.age, p.triage_category, p.status,
            p.injury_summary, p.respiratory_rate, p.heart_rate, p.spo2, p.location_label, p.triaged_by_name,
        ])

    writer.writerow([])
    writer.writerow(["--- DISASTER INCIDENTS ---"])
    writer.writerow(["Code", "Title", "Type", "Severity", "Status", "Location", "Affected Population"])
    for i in db.query(DisasterIncident).order_by(DisasterIncident.id).all():
        writer.writerow([i.code, i.title, i.incident_type, i.severity, i.status, i.location_name, i.affected_population])

    writer.writerow([])
    writer.writerow(["--- XR TRAINING SESSIONS ---"])
    writer.writerow(["ID", "Trainee", "Mode", "Score", "Triage Accuracy %", "Elapsed (s)", "Completed At"])
    for s in db.query(TrainingSession).order_by(TrainingSession.completed_at.desc()).all():
        writer.writerow([s.id, s.trainee_name, s.mode, s.score, s.triage_accuracy, s.elapsed_seconds, s.completed_at.isoformat()])

    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=rescuesphere-xr-report.csv"},
    )


@router.get("/export/pdf")
def export_pdf(db: Session = Depends(get_db)) -> StreamingResponse:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=36, bottomMargin=36)
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("RS_Title", parent=styles["Heading1"], textColor=colors.HexColor("#0f172a"), fontSize=18, spaceAfter=6)
    sub_style = ParagraphStyle("RS_Sub", parent=styles["Normal"], textColor=colors.HexColor("#475569"), fontSize=9, spaceAfter=14)
    sec_style = ParagraphStyle("RS_Sec", parent=styles["Heading2"], textColor=colors.HexColor("#1d4ed8"), fontSize=12, spaceBefore=12, spaceAfter=6)

    elements = [
        Paragraph("RescueSphere XR — Disaster Response & Triage Report", title_style),
        Paragraph(
            f"Generated: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')} | "
            "Notice: Includes simulated demonstration records. Triage decisions remain the responsibility of trained medical personnel.",
            sub_style,
        ),
    ]

    # Triage summary table
    elements.append(Paragraph("1. Emergency Triage Registry", sec_style))
    patients = db.query(Patient).order_by(Patient.triage_category, Patient.id).limit(30).all()
    p_data = [["Code", "Patient", "Age", "Category", "Status", "Location"]]
    for p in patients:
        p_data.append([p.patient_code, p.full_name[:22], str(p.age), p.triage_category, p.status, p.location_label[:20]])
    p_table = Table(p_data, repeatRows=1, colWidths=[65, 130, 35, 70, 80, 140])
    p_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f2557")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f1f5f9")]),
        ("PADDING", (0, 0), (-1, -1), 5),
    ]))
    elements.append(p_table)

    # Incidents table
    elements.append(Spacer(1, 10))
    elements.append(Paragraph("2. Active & Tracked Incidents", sec_style))
    incidents = db.query(DisasterIncident).order_by(DisasterIncident.id).all()
    i_data = [["Code", "Title", "Type", "Severity", "Status", "Affected"]]
    for i in incidents:
        i_data.append([i.code, i.title[:28], i.incident_type, i.severity.upper(), i.status, str(i.affected_population)])
    i_table = Table(i_data, repeatRows=1, colWidths=[60, 180, 75, 65, 70, 70])
    i_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1e3a8a")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f8fafc")]),
        ("PADDING", (0, 0), (-1, -1), 5),
    ]))
    elements.append(i_table)

    # Training sessions
    elements.append(Spacer(1, 10))
    elements.append(Paragraph("3. Recent XR Training Performance", sec_style))
    sessions = db.query(TrainingSession).order_by(TrainingSession.completed_at.desc()).limit(15).all()
    t_data = [["Trainee", "Mode", "Score", "Triage Accuracy", "Elapsed (s)"]]
    for s in sessions:
        t_data.append([s.trainee_name, s.mode, f"{s.score}/{s.max_score}", f"{s.triage_accuracy:.1f}%", str(s.elapsed_seconds)])
    t_table = Table(t_data, repeatRows=1, colWidths=[150, 95, 75, 110, 90])
    t_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0e7490")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cbd5e1")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#ecfeff")]),
        ("PADDING", (0, 0), (-1, -1), 5),
    ]))
    elements.append(t_table)

    doc.build(elements)
    buffer.seek(0)
    return StreamingResponse(
        buffer,
        media_type="application/pdf",
        headers={"Content-Disposition": "attachment; filename=rescuesphere-xr-report.pdf"},
    )
