@echo off
echo ========================================
echo   BookEase - Starting All Services
echo ========================================
echo.

echo [1/4] Checking MongoDB...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% neq 0 (
    echo MongoDB is not running. Starting MongoDB...
    net start MongoDB
) else (
    echo MongoDB is already running.
)
echo.

echo [2/4] Checking Redis...
tasklist /FI "IMAGENAME eq redis-server.exe" 2>NUL | find /I /N "redis-server.exe">NUL
if %errorlevel% neq 0 (
    echo Redis is not running. Please start Redis manually.
    echo Run: redis-server
    pause
) else (
    echo Redis is already running.
)
echo.

echo [3/4] Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm start"
timeout /t 3 >nul
echo.

echo [4/4] Starting Worker...
start "Worker Process" cmd /k "cd backend && node worker.js"
timeout /t 2 >nul
echo.

echo [5/5] Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm start"
echo.

echo ========================================
echo   All Services Started!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause >nul
