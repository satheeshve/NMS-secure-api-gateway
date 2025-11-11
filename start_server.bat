@echo off
title NMS Secure API Gateway - Server
color 0A

echo ============================================================
echo    NMS Secure API Gateway for Northbound Interfaces
echo ============================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python is not installed or not in PATH
    echo.
    echo Please install Python from https://www.python.org/downloads/
    echo Make sure to check "Add Python to PATH" during installation
    echo.
    pause
    exit /b 1
)

echo [OK] Python is installed
echo.

REM Check if we're in the right directory
if not exist "backend\app.py" (
    echo [ERROR] Cannot find backend\app.py
    echo Please run this script from the NMS project root directory
    echo.
    pause
    exit /b 1
)

echo [INFO] Checking dependencies...
echo.

REM Install dependencies if needed
pip show Flask >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Installing Python dependencies...
    cd backend
    pip install -r requirements.txt
    cd ..
    echo.
)

echo [OK] All dependencies are installed
echo.

REM Start the server
echo ============================================================
echo    Starting API Gateway Server...
echo ============================================================
echo.
echo Server will start on: http://localhost:5000
echo.
echo IMPORTANT: Keep this window open while using the dashboard!
echo.
echo To stop the server, press Ctrl+C
echo.
echo ============================================================
echo.

cd backend
python app.py

REM If server stops
echo.
echo ============================================================
echo    Server has stopped
echo ============================================================
echo.
pause
