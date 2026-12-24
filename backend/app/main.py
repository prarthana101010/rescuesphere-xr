from __future__ import annotations

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import alerts, ambulances, analytics, auth, dashboard, facilities, incidents, patients, teams, training
from app.ws import ws_manager

settings = get_settings()

app = FastAPI(
    title="RescueSphere XR API",
    description="XR-Based Emergency Triage and Collaborative Disaster Response Training (PostgreSQL + FastAPI + WebSockets)",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(dashboard.router)
app.include_router(incidents.router)
app.include_router(patients.router)
app.include_router(teams.router)
app.include_router(alerts.router)
app.include_router(facilities.router)
app.include_router(ambulances.router)
app.include_router(training.router)
app.include_router(analytics.router)


@app.get("/api/health")
def health_check() -> dict:
    return {
        "status": "ok",
        "service": "RescueSphere XR API",
        "database": "postgresql",
        "demo_mode": settings.DEMO_MODE,
    }


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket) -> None:
    await ws_manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            if data == "ping":
                await websocket.send_json({"event": "pong"})
    except WebSocketDisconnect:
        await ws_manager.disconnect(websocket)
    except Exception:
        await ws_manager.disconnect(websocket)
