from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import require_roles
from app.database import get_db
from app.models import Patient, User
from app.schemas import PatientCreate, PatientOut, PatientUpdate
from app.ws import ws_manager

router = APIRouter(prefix="/api/patients", tags=["Emergency Triage"])


@router.get("", response_model=List[PatientOut])
def list_patients(
    triage_category: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db),
) -> List[PatientOut]:
    query = db.query(Patient)
    if triage_category:
        query = query.filter(Patient.triage_category == triage_category.upper())
    if status_filter:
        query = query.filter(Patient.status == status_filter)
    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            (Patient.full_name.ilike(term))
            | (Patient.patient_code.ilike(term))
            | (Patient.injury_summary.ilike(term))
        )
    return [PatientOut.model_validate(p) for p in query.order_by(Patient.updated_at.desc()).all()]


@router.post("", response_model=PatientOut, status_code=status.HTTP_201_CREATED)
async def create_patient(
    payload: PatientCreate,
    current_user: User = Depends(require_roles("admin", "coordinator", "medical_officer", "rescue_member")),
    db: Session = Depends(get_db),
) -> PatientOut:
    count = db.query(Patient).count()
    code = payload.patient_code.strip().upper() if payload.patient_code else f"VIC-{1001 + count}"
    while db.query(Patient).filter(Patient.patient_code == code).first():
        count += 1
        code = f"VIC-{1001 + count}"

    data = payload.model_dump(exclude={"patient_code"})
    patient = Patient(
        patient_code=code,
        **data,
        triaged_by_id=current_user.id,
        triaged_by_name=current_user.full_name,
    )
    if patient.triage_category == "BLACK":
        patient.status = "deceased"
    db.add(patient)
    db.commit()
    db.refresh(patient)
    out = PatientOut.model_validate(patient)
    await ws_manager.broadcast("patient_created", out.model_dump(mode="json"))
    return out


@router.patch("/{patient_id}", response_model=PatientOut)
async def update_patient(
    patient_id: int,
    payload: PatientUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator", "medical_officer", "rescue_member")),
    db: Session = Depends(get_db),
) -> PatientOut:
    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient record not found.")

    updates = payload.model_dump(exclude_unset=True)
    for key, value in updates.items():
        setattr(patient, key, value)
    if "triage_category" in updates:
        patient.triaged_by_id = current_user.id
        patient.triaged_by_name = current_user.full_name
        if updates["triage_category"] == "BLACK":
            patient.status = "deceased"

    db.commit()
    db.refresh(patient)
    out = PatientOut.model_validate(patient)
    await ws_manager.broadcast("patient_updated", out.model_dump(mode="json"))
    return out


@router.delete("/{patient_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_patient(
    patient_id: int,
    current_user: User = Depends(require_roles("admin", "medical_officer")),
    db: Session = Depends(get_db),
) -> None:
    patient = db.query(Patient).filter(Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient record not found.")
    db.delete(patient)
    db.commit()
