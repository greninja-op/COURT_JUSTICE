#!/bin/bash

echo "========================================"
echo "Court Justice System - Quick Start"
echo "========================================"
echo ""

echo "Checking Docker..."
if ! docker ps > /dev/null 2>&1; then
    echo "ERROR: Docker is not running!"
    echo "Please start Docker Desktop first."
    echo ""
    exit 1
fi
echo "Docker is running!"
echo ""

echo "Stopping any processes on port 3000..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
echo ""

echo "Starting Docker services..."
docker-compose up -d
echo ""

echo "Waiting for PostgreSQL to be ready..."
sleep 5
echo ""

echo "Setting up database and creating user..."
cd backend
node complete-setup.js
cd ..
echo ""

echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the application:"
echo "  1. Backend:  cd backend && npm start"
echo "  2. Frontend: cd frontend && npm run dev"
echo ""
echo "Login with:"
echo "  Email: qwerty@gmail.com"
echo "  Password: 12345678"
echo ""
