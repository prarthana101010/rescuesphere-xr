from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import require_roles
from app.database import get_db
from app.models import Facility, User
from app.schemas import FacilityCreate, FacilityOut, FacilityUpdate

router = APIRouter(prefix="/api/facilities", tags=["Hospitals & Shelters"])


@router.get("", response_model=List[FacilityOut])
def list_facilities(
    facility_type: Optional[str] = Query(None),
    db: Session = Depends(get_db),
) -> List[FacilityOut]:
    query = db.query(Facility)
    if facility_type:
        query = query.filter(Facility.facility_type == facility_type)
    return [FacilityOut.model_validate(f) for f in query.order_by(Facility.id.asc()).all()]


@router.post("", response_model=FacilityOut, status_code=status.HTTP_201_CREATED)
def create_facility(
    payload: FacilityCreate,
    current_user: User = Depends(require_roles("admin")),
    db: Session = Depends(get_db),
) -> FacilityOut:
    count = db.query(Facility).count()
    prefix = "HSP" if payload.facility_type in ("hospital", "medical_center") else "SHL"
    code = f"{prefix}-{101 + count}"
    while db.query(Facility).filter(Facility.code == code).first():
        count += 1
        code = f"{prefix}-{101 + count}"

    facility = Facility(code=code, **payload.model_dump())
    db.add(facility)
    db.commit()
    db.refresh(facility)
    return FacilityOut.model_validate(facility)


@router.patch("/{facility_id}", response_model=FacilityOut)
def update_facility(
    facility_id: int,
    payload: FacilityUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator")),
    db: Session = Depends(get_db),
) -> FacilityOut:
    facility = db.query(Facility).filter(Facility.id == facility_id).first()
    if not facility:
        raise HTTPException(status_code=404, detail="Facility not found.")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(facility, key, value)
    db.commit()
    db.refresh(facility)
    return FacilityOut.model_validate(facility)


@router.delete("/{facility_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_facility(
    facility_id: int,
    current_user: User = Depends(require_roles("admin")),
    db: Session = Depends(get_db),
) -> None:
    facility = db.query(Facility).filter(Facility.id == facility_id).first()
    if not facility:
        raise HTTPException(status_code=404, detail="Facility not found.")
    db.delete(facility)
    db.commit()
