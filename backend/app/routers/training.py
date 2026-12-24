from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.database import get_db
from app.models import TrainingScenario, TrainingSession, User
from app.schemas import ScenarioOut, TrainingSessionCreate, TrainingSessionOut
from app.ws import ws_manager

router = APIRouter(prefix="/api/training", tags=["XR Training Center"])


@router.get("/scenarios", response_model=List[ScenarioOut])
def list_scenarios(db: Session = Depends(get_db)) -> List[ScenarioOut]:
    rows = db.query(TrainingScenario).filter(TrainingScenario.is_active.is_(True)).order_by(TrainingScenario.id.asc()).all()
    return [ScenarioOut.model_validate(s) for s in rows]


@router.get("/scenarios/{slug}", response_model=ScenarioOut)
def get_scenario(slug: str, db: Session = Depends(get_db)) -> ScenarioOut:
    scenario = db.query(TrainingScenario).filter(TrainingScenario.slug == slug).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Training scenario not found.")
    return ScenarioOut.model_validate(scenario)


@router.get("/sessions", response_model=List[TrainingSessionOut])
def list_sessions(
    scenario_id: Optional[int] = Query(None),
    db: Session = Depends(get_db),
) -> List[TrainingSessionOut]:
    query = db.query(TrainingSession)
    if scenario_id:
        query = query.filter(TrainingSession.scenario_id == scenario_id)
    rows = query.order_by(TrainingSession.completed_at.desc()).limit(50).all()
    return [TrainingSessionOut.model_validate(s) for s in rows]


@router.post("/sessions", response_model=TrainingSessionOut, status_code=status.HTTP_201_CREATED)
async def create_session(
    payload: TrainingSessionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> TrainingSessionOut:
    scenario = db.query(TrainingScenario).filter(TrainingScenario.id == payload.scenario_id).first()
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found.")

    session_row = TrainingSession(
        **payload.model_dump(),
        user_id=current_user.id,
        trainee_name=current_user.full_name,
        status="completed",
    )
    db.add(session_row)
    db.commit()
    db.refresh(session_row)
    out = TrainingSessionOut.model_validate(session_row)
    await ws_manager.broadcast("training_completed", {"trainee_name": current_user.full_name, "score": out.score, "scenario": scenario.title})
    return out
