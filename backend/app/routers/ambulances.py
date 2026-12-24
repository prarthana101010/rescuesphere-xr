from __future__ import annotations

from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Ambulance
from app.schemas import AmbulanceOut

router = APIRouter(prefix="/api/ambulances", tags=["Ambulances"])


@router.get("", response_model=List[AmbulanceOut])
def list_ambulances(db: Session = Depends(get_db)) -> List[AmbulanceOut]:
    return [AmbulanceOut.model_validate(a) for a in db.query(Ambulance).order_by(Ambulance.id.asc()).all()]
