@echo off
set "PATH=C:\Users\LENOVO\.gemini\antigravity\scratch\node-v20.18.0-win-x64;%PATH%"
cd /d "%~dp0server"
echo ========================================================
echo   Starting MindMate Backend Server on http://localhost:5000
echo ========================================================
npm run dev
pause
