@echo off
REM Court Justice API Test Script for Windows
REM This script tests the basic API endpoints

echo ===================================
echo Court Justice API Test
echo ===================================
echo.

set BASE_URL=http://localhost:3000

REM Test 1: Health Check
echo Test 1: Health Check
curl -s %BASE_URL%/health
echo.
echo.

REM Test 2: Register a new user
echo Test 2: Register New User
curl -X POST %BASE_URL%/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"testuser@example.com\",\"password\":\"password123\",\"role\":\"CIVILIAN\",\"full_name\":\"Test User\",\"phone\":\"1234567890\"}"
echo.
echo.

REM Test 3: Login
echo Test 3: User Login
curl -X POST %BASE_URL%/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"testuser@example.com\",\"password\":\"password123\"}"
echo.
echo.

echo ===================================
echo Test Complete
echo ===================================
echo.
echo Note: To test authenticated endpoints, copy the token from above
echo and run: curl -H "Authorization: Bearer YOUR_TOKEN" %BASE_URL%/api/cases
pause
