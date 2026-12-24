@echo off
echo === RescueSphere XR Frontend Setup ===
cd /d "%~dp0..\frontend"
if not exist ".env" (
  copy ".env.example" ".env"
)
npm install
npm run build
echo.
echo Frontend installed and verified! Run scripts\start_frontend.bat to start dev server.
pause
