# Deploying RescueSphere XR Publicly (No Localhost)

Your project is ready for **free HTTPS public hosting** so **anyone** on any phone, tablet, laptop, or VR headset can open and install it!

---

## Option A — Fastest Public Link (3 Minutes, Free HTTPS)
**Host the Frontend on Vercel or Netlify** — works immediately with all 12 pages, 3D XR simulations, Leaflet maps, PWA phone install, offline First-Aid, and EN/हि/ES switcher.

### Using Vercel (Recommended)
1. Push this project folder to a **GitHub** repository.
2. Go to https://vercel.com and sign in with GitHub.
3. Click **Add New → Project** and select your repo.
4. Set **Root Directory** to **`frontend`**.
5. Framework Preset: **Vite** (Build: `npm run build`, Output: `dist`).
6. Click **Deploy**.
7. Share your live link (e.g., `https://rescuesphere-xr.vercel.app`) with anyone!
   - SPA routing is preconfigured via `frontend/vercel.json`.
   - Phones can install it straight from Chrome / Safari (**Add to Home Screen**).

### Using Netlify Drop (Zero GitHub Needed)
1. Build locally in Command Prompt:
   ```cmd
   cd /d "C:\Users\NAISE GUPTA\.gemini\antigravity\scratch\rescuesphere-xr\frontend"
   npm run build
   ```
2. Go to https://app.netlify.com/drop
3. Drag and drop the **`frontend\dist`** folder onto the page.
4. Copy your instant public `https://...netlify.app` link!
   - SPA routing is preconfigured via `frontend/public/_redirects`.

---

## Option B — Full Live Multi-User Backend (PostgreSQL + FastAPI + WebSockets)
For **shared accounts & real-time sync across different people's devices** (strictly PostgreSQL — no SQLite, no Docker):

### 1. Database — Neon (Free Cloud PostgreSQL)
1. Sign up at https://neon.tech → create project `rescuesphere-xr`.
2. Copy the `postgresql://...` connection string.

### 2. Backend — Render (Free Python Web Service)
1. Go to https://render.com → **New → Web Service** → connect your GitHub repo.
2. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `alembic upgrade head && python run_seed.py && uvicorn app.main:app --host 0.0.0.0 --port $PORT`
3. Add **Environment Variables**:
   - `DATABASE_URL` = *(your Neon `postgresql://...` URL)*
   - `JWT_SECRET_KEY` = *(any long random string)*
   - `CORS_ORIGINS` = `https://your-vercel-app.vercel.app`
4. Deploy → copy your backend URL (e.g., `https://rescuesphere-api.onrender.com`).

### 3. Connect Frontend to Live Backend
In **Vercel → Project → Settings → Environment Variables**, add:
- `VITE_API_URL` = `https://rescuesphere-api.onrender.com`
- `VITE_WS_URL` = `wss://rescuesphere-api.onrender.com/ws`

Redeploy Vercel — the header pill automatically switches to **`Collab Live`**, and **everyone worldwide** shares the same live PostgreSQL database & WebSocket comms!

---

## Option C — Quick Share on Same Wi-Fi / College Hotspot (Right Now)
```cmd
cd /d "C:\Users\NAISE GUPTA\.gemini\antigravity\scratch\rescuesphere-xr\frontend"
npm run dev -- --host
```
Share the **`Network: http://192.168.x.x:5173/`** link printed in the terminal with anyone on the same Wi-Fi!
