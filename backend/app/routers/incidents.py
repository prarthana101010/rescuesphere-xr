from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, require_roles
from app.database import get_db
from app.models import DisasterIncident, User
from app.schemas import IncidentCreate, IncidentOut, IncidentUpdate
from app.ws import ws_manager

router = APIRouter(prefix="/api/incidents", tags=["Incidents"])


@router.get("", response_model=List[IncidentOut])
def list_incidents(
    incident_type: Optional[str] = Query(None),
    severity: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    db: Session = Depends(get_db),
) -> List[IncidentOut]:
    query = db.query(DisasterIncident)
    if incident_type:
        query = query.filter(DisasterIncident.incident_type == incident_type)
    if severity:
        query = query.filter(DisasterIncident.severity == severity)
    if status_filter:
        query = query.filter(DisasterIncident.status == status_filter)
    return [IncidentOut.model_validate(x) for x in query.order_by(DisasterIncident.created_at.desc()).all()]


@router.post("", response_model=IncidentOut, status_code=status.HTTP_201_CREATED)
async def create_incident(
    payload: IncidentCreate,
    current_user: User = Depends(require_roles("admin", "coordinator", "rescue_member", "medical_officer")),
    db: Session = Depends(get_db),
) -> IncidentOut:
    count = db.query(DisasterIncident).count()
    code = f"INC-{201 + count}"
    while db.query(DisasterIncident).filter(DisasterIncident.code == code).first():
        count += 1
        code = f"INC-{201 + count}"

    incident = DisasterIncident(
        code=code,
        **payload.model_dump(),
        reported_by_id=current_user.id,
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    out = IncidentOut.model_validate(incident)
    await ws_manager.broadcast("incident_created", out.model_dump(mode="json"))
    return out


@router.patch("/{incident_id}", response_model=IncidentOut)
async def update_incident(
    incident_id: int,
    payload: IncidentUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator", "rescue_member")),
    db: Session = Depends(get_db),
) -> IncidentOut:
    incident = db.query(DisasterIncident).filter(DisasterIncident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found.")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(incident, key, value)
    db.commit()
    db.refresh(incident)
    out = IncidentOut.model_validate(incident)
    await ws_manager.broadcast("incident_updated", out.model_dump(mode="json"))
    return out


@router.delete("/{incident_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_incident(
    incident_id: int,
    current_user: User = Depends(require_roles("admin", "coordinator")),
    db: Session = Depends(get_db),
) -> None:
    incident = db.query(DisasterIncident).filter(DisasterIncident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found.")
    db.delete(incident)
    db.commit()
