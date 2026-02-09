@echo off
REM Backend Startup Script for Windows

echo === Backend Setup ===
echo.

cd backend

REM Activate virtual environment
if exist .venv\Scripts\activate.bat (
    echo Activating virtual environment...
    call .venv\Scripts\activate.bat
)

REM Test environment variables
echo Testing environment variables...
python -c "from src.config import settings; print('DATABASE_URL:', settings.DATABASE_URL[:50] + '...'); print('BETTER_AUTH_SECRET:', settings.BETTER_AUTH_SECRET[:10] + '...'); print('Backend config working!')"

echo.
echo Starting backend server on http://localhost:8000
echo Press Ctrl+C to stop
echo.

uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
