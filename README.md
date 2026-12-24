# RescueSphere XR

**Problem Statement:** `3MED 03 – XR-Based Emergency Triage and Collaborative Disaster Response Training`

RescueSphere XR is a full-stack emergency management and Extended Reality (XR) disaster response training platform combining:
- **Interactive 3D / WebXR Disaster Training** (`Three.js` + `React Three Fiber`) with 4 scenarios: Flood Rescue, Earthquake & Collapse, Fire Evacuation, and Mass-Casualty Incident (MCI).
- **Personnel-Verified Emergency Triage** (`RED`, `YELLOW`, `GREEN`, `BLACK` START categories) with vital signs logging and status updates.
- **Interactive Geospatial Disaster Map** (`Leaflet` + OpenStreetMap) with hazard zones, rescue teams, ambulances, hospitals, shelters, and evacuation routes.
- **Collaborative Rescue Coordination** with WebSockets, mission assignment, progress tracking, and emergency radio channels.
- **Analytics & Exports** (`Recharts`) with downloadable **PDF** (`reportlab`) and **CSV** reports.
- **Backend & Database:** Python **FastAPI**, **SQLAlchemy**, **Alembic**, **JWT** authentication with **5 RBAC roles**, and **PostgreSQL only** (no SQLite, no Docker).

---

## Important Transparency & Clinical Disclaimers

- **Simulated Data:** Weather forecasts, ambulance positions, hazard zones, hospital bed capacities, and emergency alerts are clearly labeled **SIMULATED** demonstration records. No fabricated live telemetry is presented as real-world fact.
- **Triage Responsibility:** Triage categories must always remain the decision and responsibility of trained medical/emergency personnel. RescueSphere XR assists documentation, training, and coordination — it does not issue automated medical diagnoses.
- **Emergency Calls:** For real emergencies, contact official local emergency services (e.g., `112` / `911`).

---

## Prerequisites (No Docker / No SQLite)

- **Node.js** 18+ and `npm`
- **Python** 3.10+
- **PostgreSQL** 14+ running locally

---

## Setup Instructions (Windows CMD)

### 1. Create the PostgreSQL Database

```cmd
createdb -U postgres rescuesphere_xr
```

(Or create `rescuesphere_xr` inside **pgAdmin** / `psql`.)

### 2. Configure & Start Backend

```cmd
cd backend
copy .env.example .env
# Edit backend\.env so DATABASE_URL matches your local PostgreSQL password

python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

alembic upgrade head
python run_seed.py

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs will be available at: `http://localhost:8000/docs`

### 3. Configure & Start Frontend

```cmd
cd frontend
copy .env.example .env
npm install
npm run build
npm run dev
```

Open: `http://localhost:5173`

*(Convenience scripts are also included in `scripts\setup_backend.bat`, `scripts\setup_frontend.bat`, `scripts\start_backend.bat`, and `scripts\start_frontend.bat`.)*

---

## Seeded Demo Accounts (All 5 Roles)

| Role | Email | Password |
| --- | --- | --- |
| Administrator | `admin@rescuesphere.xr` | `RescueAdmin2026!` |
| Disaster Response Coordinator | `coordinator@rescuesphere.xr` | `CoordDemo2026!` |
| Medical Officer | `medical@rescuesphere.xr` | `MedDemo2026!` |
| Rescue Team Member | `rescue@rescuesphere.xr` | `TeamDemo2026!` |
| Training Participant | `trainee@rescuesphere.xr` | `TrainDemo2026!` |

---

## Application Pages (12 Total)

1. `/` — Landing Page (`"Prepare. Respond. Save Lives."`, 3D Command Sphere)
2. `/auth` — Login & Registration (with role selection & quick demo fill)
3. `/dashboard` — Main Command Dashboard (KPIs, charts, simulated weather, alerts)
4. `/map` — Live Disaster Map (Leaflet + OpenStreetMap + layers + evacuation corridors)
5. `/triage` — Smart Emergency Triage (RED / YELLOW / GREEN / BLACK + vitals + CRUD)
6. `/xr-training` — XR Training Center (Interactive 3D / WebXR simulator + scoring)
7. `/scenarios/:slug` — Disaster Scenario Details (Briefing, objectives, leaderboard)
8. `/teams` — Rescue Team Management & Collaborative Comms (Missions + WebSocket chat)
9. `/alerts` — Emergency Alerts & SOS (GPS consent + lifecycle tracking)
10. `/facilities` — Hospital & Shelter Locator (Directions + admin CRUD)
11. `/analytics` — Analytics & Reports (Recharts + PDF / CSV export)
12. `/profile` — User Profile, Role Permissions & Settings

---

## Key Backend Architecture

```
backend/
├── alembic/versions/0001_initial_schema.py   # PostgreSQL schema migration
├── app/
│   ├── config.py                             # Enforces PostgreSQL-only DATABASE_URL
│   ├── database.py                           # SQLAlchemy engine & session
│   ├── models.py                             # 11 normalized ORM models
│   ├── schemas.py                            # Pydantic v2 validation schemas
│   ├── auth.py                               # bcrypt + PyJWT + RBAC dependency
│   ├── ws.py                                 # WebSocket real-time hub
│   ├── seed.py                               # Idempotent demo seeder
│   ├── main.py                               # FastAPI app & /ws endpoint
│   └── routers/                              # auth, dashboard, incidents, patients,
│                                             # teams, alerts, facilities, ambulances,
│                                             # training, analytics (CSV/PDF)
```

## XR Controls

- **Orbit / Look:** Drag with mouse (scroll to zoom)
- **Move (Walk Mode):** `W` / `A` / `S` / `D` or Arrow Keys (`Q` / `E` for elevation)
- **Inspect Victims:** Click any glowing victim beacon to open vitals & assign triage tags
- **Confirm Safe Exit:** Click the green **SAFE EXIT** gate
- **Coordinate Rescue:** Click the blue **RADIO BEACON** tower
- **WebXR VR Headset:** Click the **VR Headset** button in the HUD when on a compatible WebXR device/browser; desktop 3D mode works automatically when no headset is available.
