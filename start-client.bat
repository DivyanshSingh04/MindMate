@echo off
set "PATH=C:\Users\LENOVO\.gemini\antigravity\scratch\node-v20.18.0-win-x64;%PATH%"
cd /d "%~dp0client"
echo ========================================================
echo   Starting MindMate Frontend Client on http://localhost:5173
echo ========================================================
npm run dev
pause
