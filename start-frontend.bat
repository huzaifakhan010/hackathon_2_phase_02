@echo off
REM Frontend Startup Script for Windows

echo === Frontend Setup ===
echo.

cd frontend

REM Check if node_modules exists
if not exist node_modules (
    echo Installing dependencies...
    npm install
)

echo.
echo Testing environment variables...
echo NEXT_PUBLIC_API_BASE_URL should be: http://localhost:8000
echo NEXT_PUBLIC_BETTER_AUTH_URL should be: http://localhost:8000
echo.

echo Starting frontend server on http://localhost:3000
echo Press Ctrl+C to stop
echo.

npm run dev
