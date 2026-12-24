@echo off
title RescueSphere XR - Build App Icons & Dist
echo === Step 1: Generating icon-192.png and icon-512.png ===
cd /d "%~dp0frontend"
node make_icons.mjs
echo.
echo === Step 2: Building production dist folder ===
call npm run build
echo.
echo === DONE! Opening frontend folder so you can drag dist to Netlify ===
explorer .
pause
