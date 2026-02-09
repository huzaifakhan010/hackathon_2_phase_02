# Complete Setup & Test Commands for Hackathon II

## 1. Verify Environment Setup
echo "=== Checking Environment Setup ==="
echo ""

# Check .env exists
if [ -f ".env" ]; then
    echo "✓ Root .env file exists"
else
    echo "✗ .env file missing - create it from .env.example"
    exit 1
fi

# Check gitignore
git check-ignore .env > /dev/null 2>&1 && echo "✓ .env is gitignored" || echo "⚠ .env not gitignored"

echo ""

## 2. Backend Setup & Test
echo "=== Backend Setup ==="
cd backend

# Activate virtual environment (if exists)
if [ -d ".venv" ]; then
    echo "Activating virtual environment..."
    source .venv/bin/activate 2>/dev/null || source .venv/Scripts/activate 2>/dev/null
fi

# Test env loading
echo "Testing environment variables..."
python -c "from src.config import settings; print('✓ DATABASE_URL:', settings.DATABASE_URL[:50] + '...'); print('✓ BETTER_AUTH_SECRET:', settings.BETTER_AUTH_SECRET[:10] + '...'); print('✓ Backend config working!')"

# Start backend server
echo ""
echo "Starting backend server on http://localhost:8000"
echo "Press Ctrl+C to stop"
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000

## 3. Frontend Setup & Test (run in separate terminal)
# cd frontend
# npm run dev

## 4. Test API Connection
# curl http://localhost:8000/health
# curl http://localhost:8000/api/docs
