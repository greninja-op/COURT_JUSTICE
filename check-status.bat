@echo off
echo ========================================
echo Court Justice System - Status Check
echo ========================================
echo.

echo [1/5] Checking Docker...
docker ps >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is NOT running
    echo    Please start Docker Desktop
    goto :end
) else (
    echo ✅ Docker is running
)
echo.

echo [2/5] Checking Docker services...
docker-compose ps
echo.

echo [3/5] Checking port 3000...
netstat -ano | findstr :3000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Port 3000 is in use (backend running)
) else (
    echo ⚠️  Port 3000 is free (backend not running)
)
echo.

echo [4/5] Checking port 5173...
netstat -ano | findstr :5173 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Port 5173 is in use (frontend running)
) else (
    echo ⚠️  Port 5173 is free (frontend not running)
)
echo.

echo [5/5] Checking database connection...
cd backend
node -e "const {Pool}=require('pg');const p=new Pool({user:'civiceye_user',host:'localhost',database:'civiceye',password:'civiceye_pass',port:5432});p.query('SELECT 1').then(()=>{console.log('✅ Database connected');p.end()}).catch(e=>{console.log('❌ Database not connected:',e.message);p.end()})"
cd ..
echo.

:end
echo ========================================
echo.
echo Next steps:
echo   - If Docker not running: Start Docker Desktop
echo   - If services not running: Run start-everything.bat
echo   - If backend not running: cd backend ^&^& npm start
echo   - If frontend not running: cd frontend ^&^& npm run dev
echo.
pause
