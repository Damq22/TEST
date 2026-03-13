@echo off
REM Mosque Attendance System - Quick Start
REM This batch file will start the application

cd /d "%~dp0"
color 0A
cls

echo.
echo ============================================
echo   KEHADIRAN KE MASJID - Attendance System
echo   Quick Start
echo ============================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js detected: 
node -v
echo.

REM Check if npm is installed
npm -v >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

REM Navigate to app directory
cd /d "%~dp0KEHADIRAN_KE_MASJID"

REM Check if node_modules exist
if not exist "node_modules" (
    echo First time setup...
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies!
        pause
        exit /b 1
    )
)

REM Ensure public folder dependencies
cd public
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install frontend dependencies!
        pause
        exit /b 1
    )
)
cd ..

REM Start the server
REM Open browser only if server starts successfully
start "" cmd /c "node server.js & if %errorlevel% neq 0 pause"

REM Open application in browser
start http://localhost:3000

pause
