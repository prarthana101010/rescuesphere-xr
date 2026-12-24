from __future__ import annotations

from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, require_roles
from app.database import get_db
from app.models import CommMessage, RescueMission, RescueTeam, User
from app.schemas import (
    CommMessageCreate,
    CommMessageOut,
    MissionCreate,
    MissionOut,
    MissionUpdate,
    TeamCreate,
    TeamOut,
    TeamUpdate,
)
from app.ws import ws_manager

router = APIRouter(prefix="/api/teams", tags=["Rescue Teams & Coordination"])


@router.get("", response_model=List[TeamOut])
def list_teams(db: Session = Depends(get_db)) -> List[TeamOut]:
    return [TeamOut.model_validate(t) for t in db.query(RescueTeam).order_by(RescueTeam.id.asc()).all()]


@router.post("", response_model=TeamOut, status_code=status.HTTP_201_CREATED)
async def create_team(
    payload: TeamCreate,
    current_user: User = Depends(require_roles("admin", "coordinator")),
    db: Session = Depends(get_db),
) -> TeamOut:
    count = db.query(RescueTeam).count()
    code = f"TM-{10 + count}"
    while db.query(RescueTeam).filter(RescueTeam.code == code).first():
        count += 1
        code = f"TM-{10 + count}"

    team = RescueTeam(code=code, **payload.model_dump())
    db.add(team)
    db.commit()
    db.refresh(team)
    out = TeamOut.model_validate(team)
    await ws_manager.broadcast("team_updated", out.model_dump(mode="json"))
    return out


@router.patch("/{team_id}", response_model=TeamOut)
async def update_team(
    team_id: int,
    payload: TeamUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator", "rescue_member")),
    db: Session = Depends(get_db),
) -> TeamOut:
    team = db.query(RescueTeam).filter(RescueTeam.id == team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Rescue team not found.")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(team, key, value)
    db.commit()
    db.refresh(team)
    out = TeamOut.model_validate(team)
    await ws_manager.broadcast("team_updated", out.model_dump(mode="json"))
    return out


@router.get("/missions", response_model=List[MissionOut])
def list_missions(
    status_filter: Optional[str] = Query(None, alias="status"),
    db: Session = Depends(get_db),
) -> List[MissionOut]:
    query = db.query(RescueMission)
    if status_filter:
        query = query.filter(RescueMission.status == status_filter)
    return [MissionOut.model_validate(m) for m in query.order_by(RescueMission.created_at.desc()).all()]


@router.post("/missions", response_model=MissionOut, status_code=status.HTTP_201_CREATED)
async def create_mission(
    payload: MissionCreate,
    current_user: User = Depends(require_roles("admin", "coordinator")),
    db: Session = Depends(get_db),
) -> MissionOut:
    count = db.query(RescueMission).count()
    code = f"MSN-{301 + count}"
    while db.query(RescueMission).filter(RescueMission.code == code).first():
        count += 1
        code = f"MSN-{301 + count}"

    mission = RescueMission(code=code, **payload.model_dump(), assigned_by_id=current_user.id)
    if payload.team_id:
        team = db.query(RescueTeam).filter(RescueTeam.id == payload.team_id).first()
        if team:
            team.availability = "deployed"
    db.add(mission)
    db.commit()
    db.refresh(mission)
    out = MissionOut.model_validate(mission)
    await ws_manager.broadcast("mission_created", out.model_dump(mode="json"))
    return out


@router.patch("/missions/{mission_id}", response_model=MissionOut)
async def update_mission(
    mission_id: int,
    payload: MissionUpdate,
    current_user: User = Depends(require_roles("admin", "coordinator", "rescue_member")),
    db: Session = Depends(get_db),
) -> MissionOut:
    mission = db.query(RescueMission).filter(RescueMission.id == mission_id).first()
    if not mission:
        raise HTTPException(status_code=404, detail="Mission not found.")

    prev_status = mission.status
    updates = payload.model_dump(exclude_unset=True)
    for key, value in updates.items():
        setattr(mission, key, value)

    if updates.get("status") == "completed":
        mission.progress_percent = 100
        if prev_status != "completed" and mission.team_id:
            team = db.query(RescueTeam).filter(RescueTeam.id == mission.team_id).first()
            if team:
                team.missions_completed += 1
                team.availability = "available"

    db.commit()
    db.refresh(mission)
    out = MissionOut.model_validate(mission)
    await ws_manager.broadcast("mission_updated", out.model_dump(mode="json"))
    return out


@router.get("/messages", response_model=List[CommMessageOut])
def list_messages(
    channel: str = Query("global-command"),
    db: Session = Depends(get_db),
) -> List[CommMessageOut]:
    msgs = (
        db.query(CommMessage)
        .filter(CommMessage.channel == channel)
        .order_by(CommMessage.created_at.asc())
        .limit(100)
        .all()
    )
    return [CommMessageOut.model_validate(m) for m in msgs]


@router.post("/messages", response_model=CommMessageOut, status_code=status.HTTP_201_CREATED)
async def post_message(
    payload: CommMessageCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> CommMessageOut:
    msg = CommMessage(
        channel=payload.channel,
        sender_id=current_user.id,
        sender_name=current_user.full_name,
        sender_role=current_user.role,
        message=payload.message.strip(),
        priority=payload.priority,
    )
    db.add(msg)
    db.commit()
    db.refresh(msg)
    out = CommMessageOut.model_validate(msg)
    await ws_manager.broadcast("message_created", out.model_dump(mode="json"))
    return out
