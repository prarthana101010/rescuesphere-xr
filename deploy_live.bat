@echo off
title RescueSphere XR - Direct Live Deploy to Netlify
echo ==================================================
echo   RescueSphere XR - Direct Deploy (No Dragging!)
echo ==================================================
echo.
echo [1/2] Building production dist folder...
cd /d "%~dp0frontend"
call npm run build
if errorlevel 1 (
  echo Build failed! Fix the error above and try again.
  pause
  exit /b 1
)
echo.
echo [2/2] Deploying straight to Netlify production...
cd /d "%~dp0"
call netlify deploy --prod --dir=frontend/dist
echo.
echo DONE! Your live website AND installed Android APK are updated!
pause
