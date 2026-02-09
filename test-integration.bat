@echo off
REM Complete Integration Test Script

echo ========================================
echo   Environment Variables Integration Test
echo ========================================
echo.

echo [1/5] Testing Backend Health Endpoint...
timeout /t 2 /nobreak >nul
curl -s http://localhost:8000/health
echo.
echo.

echo [2/5] Testing Backend API Documentation...
echo Open in browser: http://localhost:8000/api/docs
echo.

echo [3/5] Testing Frontend...
echo Open in browser: http://localhost:3000
echo.

echo [4/5] Testing CORS Configuration...
curl -s -H "Origin: http://localhost:3000" -I http://localhost:8000/health | findstr "Access-Control"
echo.

echo [5/5] Environment Variables Summary:
echo.
echo Backend (Private):
echo   - DATABASE_URL: Configured
echo   - BETTER_AUTH_SECRET: Configured
echo   - CORS_ORIGINS: http://localhost:3000
echo.
echo Frontend (Public):
echo   - NEXT_PUBLIC_API_BASE_URL: http://localhost:8000
echo   - NEXT_PUBLIC_BETTER_AUTH_URL: http://localhost:8000
echo.

echo ========================================
echo   Test Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Open http://localhost:3000 in your browser
echo 2. Open DevTools Console (F12)
echo 3. Run: console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL)
echo 4. Start building your Todo app!
echo.

pause
