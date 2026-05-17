@echo off
echo Stopping all Node.js processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo.
echo Starting server...
cd backend
start cmd /k "node server.js"

echo.
echo Server restarted! Check the new window.
pause
