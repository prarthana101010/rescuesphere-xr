@echo off
title RescueSphere XR - Instant Browser Launcher
echo ==================================================
echo   RescueSphere XR - Direct Launch (Node.js Only)
echo ==================================================
echo.
cd /d "%~dp0frontend"
if not exist ".env" copy ".env.example" ".env" >nul
if not exist "node_modules" (
  echo Installing packages (first run only, takes ~30-60s)...
  call npm install
)
echo.
echo Starting app at http://localhost:5173 ...
start "" http://localhost:5173
call npm run dev
pause
