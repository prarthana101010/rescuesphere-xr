@echo off
echo === RescueSphere XR Backend Setup (PostgreSQL Only) ===
cd /d "%~dp0..\backend"
if not exist ".env" (
  copy ".env.example" ".env"
  echo Created backend\.env from .env.example — edit DATABASE_URL if needed.
)
python -m venv .venv
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
echo.
echo Next steps:
echo   1. Ensure PostgreSQL is running and database "rescuesphere_xr" exists:
echo        createdb rescuesphere_xr
echo   2. Run migrations:   alembic upgrade head
echo   3. Seed demo data:   python run_seed.py
echo   4. Start server:     scripts\start_backend.bat
pause
