from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, require_roles
from app.database import get_db
from app.models import EmergencyAlert, User
from app.schemas import AlertCreate, AlertOut, AlertUpdate
from app.ws import ws_manager

router = APIRouter(prefix="/api/alerts", tags=["Emergency Alerts & SOS"])


@router.get("", response_model=List[AlertOut])
def list_alerts(
    severity: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    db: Session = Depends(get_db),
) -> List[AlertOut]:
    query = db.query(EmergencyAlert)
    if severity:
        query = query.filter(EmergencyAlert.severity == severity)
    if status_filter:
        query = query.filter(EmergencyAlert.status == status_filter)
    return [AlertOut.model_validate(a) for a in query.order_by(EmergencyAlert.created_at.desc()).all()]


@router.post("", response_model=AlertOut, status_code=status.HTTP_201_CREATED)
async def create_alert(
    payload: AlertCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> AlertOut:
    count = db.query(EmergencyAlert).count()
    code = f"ALT-{501 + count}"
    while db.query(EmergencyAlert).filter(EmergencyAlert.code == code).first():
        count += 1
        code = f"ALT-{501 + count}"

    alert = EmergencyAlert(
        code=code,
        **payload.model_dump(),
        source_label="SIMULATED_DEMO" if payload.is_simulated else "USER_REPORTED_LIVE",
        created_by_id=current_user.id,
        created_by_name=current_user.full_name,
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    out = AlertOut.model_validate(alert)
    await ws_manager.broadcast("alert_created", out.model_dump(mode="json"))
    return out


@router.patch("/{alert_id}", response_model=AlertOut)
async def update_alert_status(
    alert_id: int,
    payload: AlertUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator", "medical_officer", "rescue_member")),
    db: Session = Depends(get_db),
) -> AlertOut:
    alert = db.query(EmergencyAlert).filter(EmergencyAlert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found.")
    alert.status = payload.status
    db.commit()
    db.refresh(alert)
    out = AlertOut.model_validate(alert)
    await ws_manager.broadcast("alert_updated", out.model_dump(mode="json"))
    return out
