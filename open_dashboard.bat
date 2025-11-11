@echo off
title NMS Dashboard Launcher
color 0B

echo ============================================================
echo    NMS Secure API Gateway - Dashboard Launcher
echo ============================================================
echo.

REM Check if frontend exists
if not exist "frontend\index.html" (
    echo [ERROR] Cannot find frontend\index.html
    echo Please run this script from the NMS project root directory
    echo.
    pause
    exit /b 1
)

echo [INFO] Launching NMS Dashboard in your default browser...
echo.
echo Make sure the backend server is running!
echo If not, run start_server.bat first.
echo.

REM Open dashboard in default browser
start "" "frontend\index.html"

echo [OK] Dashboard launched!
echo.
echo You can now:
echo   1. Login with the provided credentials
echo   2. Explore the dashboard features
echo   3. Test API endpoints
echo.
echo ============================================================
echo.
pause
