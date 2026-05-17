@echo off
echo ========================================
echo   EMAIL VERIFICATION - STARTING APP
echo ========================================
echo.

echo [1/4] Killing all Node processes...
taskkill /F /IM node.exe 2>nul
if %errorlevel% equ 0 (
    echo ✓ All Node processes killed
) else (
    echo ! No Node processes found
)
timeout /t 2 /nobreak >nul
echo.

echo [2/4] Starting Backend Server...
cd backend
start "Backend Server" cmd /k "echo BACKEND SERVER - Watch for OTP in console && npm start"
echo ✓ Backend starting...
echo.

echo [3/4] Waiting 8 seconds for backend...
timeout /t 8 /nobreak >nul
echo ✓ Backend should be ready
echo.

echo [4/4] Starting Frontend...
cd ../frontend
start "Frontend" cmd /k "echo FRONTEND && npm start"
echo ✓ Frontend starting...
echo.

echo ========================================
echo   ALL SERVICES STARTED!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo IMPORTANT: 
echo - Register with YOUR real email address
echo - Check backend console for OTP (logged there)
echo - Check your email inbox for verification code
echo - Enter OTP on verification page
echo.
echo Press any key to close this window...
pause >nul
