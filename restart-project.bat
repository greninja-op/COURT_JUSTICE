@echo off
echo ========================================
echo  Court Justice - Quick Restart
echo ========================================
echo.

echo [1/3] Stopping containers...
docker-compose stop
echo Done.

echo.
echo [2/3] Starting containers (no rebuild)...
docker-compose start
echo Done.

echo.
echo [3/3] Checking health status...
timeout /t 10 /nobreak >nul

docker ps --filter "name=courtjustice" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo.
echo ========================================
echo  Access URLs:
echo ========================================
echo  Frontend:  http://localhost:5174
echo  Backend:   http://localhost:3000/api
echo ========================================
echo.
echo Press any key to view logs...
pause >nul

docker-compose logs -f
