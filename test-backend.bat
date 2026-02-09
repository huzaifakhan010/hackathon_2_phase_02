@echo off
REM Quick test script for backend API

echo Testing Backend API...
echo.

echo 1. Testing health endpoint...
curl -s http://localhost:8000/health
echo.
echo.

echo 2. Testing API docs...
echo Open in browser: http://localhost:8000/api/docs
echo.

echo 3. Testing CORS headers...
curl -s -I http://localhost:8000/health | findstr "Access-Control"
echo.

echo Done!
pause
