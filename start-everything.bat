@echo off
echo ========================================
echo Court Justice System - Quick Start
echo ========================================
echo.

echo Checking Docker...
docker ps >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop first.
    echo.
    pause
    exit /b 1
)
echo Docker is running!
echo.

echo Stopping any processes on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo.

echo Starting Docker services...
docker-compose up -d
echo.

echo Waiting for PostgreSQL to be ready...
timeout /t 5 /nobreak >nul
echo.

echo Setting up database and creating user...
cd backend
node complete-setup.js
cd ..
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo   1. Backend:  cd backend ^&^& npm start
echo   2. Frontend: cd frontend ^&^& npm run dev
echo.
echo Login with:
echo   Email: qwerty@gmail.com
echo   Password: 12345678
echo.
pause
