@echo off
echo Killing old Node processes...

REM Kill all node processes
taskkill /F /IM node.exe 2>nul

echo Waiting 2 seconds...
timeout /t 2 /nobreak >nul

echo Starting backend server...
cd backend
start "Backend Server" cmd /k "npm start"

echo.
echo Backend server restarted!
echo Wait 5 seconds then try again.
pause
