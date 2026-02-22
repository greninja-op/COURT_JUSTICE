@echo off
echo ========================================
echo  Court Justice - Project Startup
echo ========================================
echo.

echo [1/5] Cleaning up any existing containers...
docker-compose down -v 2>nul
echo Done.

echo.
echo [2/5] Pruning Docker system (removing unused resources)...
docker system prune -f
echo Done.

echo.
echo [3/5] Building fresh images...
docker-compose build --no-cache
echo Done.

echo.
echo [4/5] Starting all services with health checks...
docker-compose up -d

echo.
echo [5/5] Monitoring service health (this may take 60-90 seconds)...
echo.

:wait_loop
set /a counter=0
:check_health
set /a counter+=1
if %counter% GTR 30 goto timeout_error

echo Checking services... (Attempt %counter%/30)

REM Check if all containers are running
docker ps --filter "name=courtjustice" --format "{{.Names}}" | find /c "courtjustice" > temp_count.txt
set /p running_count=<temp_count.txt
del temp_count.txt

if %running_count% LSS 6 (
    echo Waiting for containers to start... (%running_count%/6 running^)
    timeout /t 3 /nobreak >nul
    goto check_health
)

REM Check health status
docker ps --filter "name=courtjustice" --filter "health=healthy" --format "{{.Names}}" | find /c "courtjustice" > temp_health.txt
set /p healthy_count=<temp_health.txt
del temp_health.txt

if %healthy_count% LSS 5 (
    echo Waiting for health checks... (%healthy_count%/5 healthy^)
    timeout /t 5 /nobreak >nul
    goto check_health
)

echo.
echo ========================================
echo  ALL SERVICES READY!
echo ========================================
echo.

docker ps --filter "name=courtjustice" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo.
echo ========================================
echo  Access URLs:
echo ========================================
echo  Frontend:  http://localhost:5174
echo  Backend:   http://localhost:3000/api
echo  MinIO:     http://localhost:9001
echo  Nginx:     http://localhost:80
echo ========================================
echo.
echo Project is ready! Press Ctrl+C to stop viewing logs.
echo.
timeout /t 3 /nobreak >nul

docker-compose logs -f
goto end

:timeout_error
echo.
echo ========================================
echo  ERROR: Services failed to start!
echo ========================================
echo.
echo Current status:
docker ps --filter "name=courtjustice" --format "table {{.Names}}\t{{.Status}}"
echo.
echo Showing logs for troubleshooting:
docker-compose logs --tail=50
echo.
echo Press any key to exit...
pause >nul

:end
