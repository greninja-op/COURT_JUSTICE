#!/bin/bash

# Court Justice API Test Script
# This script tests the basic API endpoints

echo "==================================="
echo "Court Justice API Test"
echo "==================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Base URL
BASE_URL="http://localhost:3000"

# Test 1: Health Check
echo "Test 1: Health Check"
response=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/health)
if [ $response -eq 200 ]; then
    echo -e "${GREEN}✓ Health check passed${NC}"
else
    echo -e "${RED}✗ Health check failed (HTTP $response)${NC}"
fi
echo ""

# Test 2: Register a new user
echo "Test 2: Register New User"
register_response=$(curl -s -X POST $BASE_URL/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "password123",
    "role": "CIVILIAN",
    "full_name": "Test User",
    "phone": "1234567890"
  }')

if echo "$register_response" | grep -q "user"; then
    echo -e "${GREEN}✓ User registration successful${NC}"
else
    echo -e "${RED}✗ User registration failed${NC}"
    echo "Response: $register_response"
fi
echo ""

# Test 3: Login
echo "Test 3: User Login"
login_response=$(curl -s -X POST $BASE_URL/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "password123"
  }')

if echo "$login_response" | grep -q "token"; then
    echo -e "${GREEN}✓ Login successful${NC}"
    token=$(echo $login_response | grep -o '"token":"[^"]*' | cut -d'"' -f4)
    echo "Token: ${token:0:20}..."
else
    echo -e "${RED}✗ Login failed${NC}"
    echo "Response: $login_response"
fi
echo ""

# Test 4: Get Cases (requires auth)
echo "Test 4: Get Cases (Authenticated)"
if [ ! -z "$token" ]; then
    cases_response=$(curl -s -X GET $BASE_URL/api/cases \
      -H "Authorization: Bearer $token")
    
    if echo "$cases_response" | grep -q "cases"; then
        echo -e "${GREEN}✓ Cases endpoint accessible${NC}"
    else
        echo -e "${RED}✗ Cases endpoint failed${NC}"
        echo "Response: $cases_response"
    fi
else
    echo -e "${RED}✗ Skipped (no token)${NC}"
fi
echo ""

echo "==================================="
echo "Test Complete"
echo "==================================="
