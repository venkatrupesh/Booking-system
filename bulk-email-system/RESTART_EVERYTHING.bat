@echo off
echo ========================================
echo   COMPLETE SYSTEM RESTART
echo   (Fixes SMS and Environment Issues)
echo ========================================

taskkill /F /IM node.exe 2>nul
if %errorlevel% equ 0 (
    echo ✅ All Node processes killed
) else (
    echo ℹ️  No Node processes were running
)

echo.
echo Waiting 3 seconds...
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   Verifying Environment Variables
echo ========================================
cd backend
node test-env.js

echo.
echo ========================================
echo   Starting Backend Server
echo ========================================
start "Backend Server" cmd /k "npm start"

echo.
echo Waiting 8 seconds for backend to start...
timeout /t 8 /nobreak >nul

echo.
echo ========================================
echo   Starting Worker
echo ========================================
start "Worker" cmd /k "node worker.js"

echo.
echo Waiting 3 seconds...
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   Starting Frontend
echo ========================================
cd ../frontend
start "Frontend" cmd /k "npm start"

echo.
echo ========================================
echo   All Services Started!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo IMPORTANT: Check Backend Server console for:
echo   ✅ "SMS sent to [phone]" = SMS working correctly
echo   ⚠️  "API key not configured" = Need to restart again
echo.
echo Wait 10 seconds for everything to load, then:
echo 1. Go to http://localhost:3000
echo 2. Register with phone number
echo 3. Check backend console for SMS confirmation
echo 4. Check your phone for SMS
echo.
echo Press any key to close this window...
pause >nul
