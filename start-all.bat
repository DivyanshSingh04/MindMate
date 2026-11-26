@echo off
set "PATH=C:\Users\LENOVO\.gemini\antigravity\scratch\node-v20.18.0-win-x64;%PATH%"
echo ========================================================
echo   Launching MindMate Full Stack Application...
echo ========================================================
start "MindMate Backend Server" cmd /k "set PATH=C:\Users\LENOVO\.gemini\antigravity\scratch\node-v20.18.0-win-x64;%%PATH%% && cd /d %~dp0server && npm run dev"
timeout /t 3 /nobreak >nul
start "MindMate Frontend Client" cmd /k "set PATH=C:\Users\LENOVO\.gemini\antigravity\scratch\node-v20.18.0-win-x64;%%PATH%% && cd /d %~dp0client && npm run dev"
echo.
echo Both Server and Client are starting in separate windows!
echo Opening dashboard in your default browser...
timeout /t 4 /nobreak >nul
start http://localhost:5173
echo.
