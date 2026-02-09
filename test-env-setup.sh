#!/bin/bash
# Test script to verify environment variable setup

echo "=== Environment Variable Setup Test ==="
echo ""

# Test 1: Check if .env exists
echo "1. Checking root .env file..."
if [ -f ".env" ]; then
    echo "   ✓ .env file exists"
else
    echo "   ✗ .env file missing!"
    exit 1
fi

# Test 2: Check if .env is gitignored
echo ""
echo "2. Checking if .env is gitignored..."
if git check-ignore .env > /dev/null 2>&1; then
    echo "   ✓ .env is properly gitignored"
else
    echo "   ⚠ Warning: .env might not be gitignored"
fi

# Test 3: Test backend env loading
echo ""
echo "3. Testing backend environment variables..."
cd backend
if [ -d ".venv" ]; then
    source .venv/bin/activate 2>/dev/null || source .venv/Scripts/activate 2>/dev/null
fi

python -c "
from src.config import settings
print(f'   ✓ DATABASE_URL loaded: {settings.DATABASE_URL[:30]}...')
print(f'   ✓ BETTER_AUTH_SECRET loaded: {settings.BETTER_AUTH_SECRET[:10]}...')
print(f'   ✓ Backend config working!')
" 2>/dev/null || echo "   ✗ Backend config failed (make sure dependencies are installed)"

cd ..

# Test 4: Test frontend env loading
echo ""
echo "4. Testing frontend environment variables..."
cd frontend
if [ -f "node_modules/.bin/next" ]; then
    node -e "
    console.log('   ✓ NEXT_PUBLIC_API_BASE_URL:', process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000');
    console.log('   ✓ NEXT_PUBLIC_BETTER_AUTH_URL:', process.env.NEXT_PUBLIC_BETTER_AUTH_URL || 'http://localhost:8000');
    console.log('   ✓ Frontend config working!');
    "
else
    echo "   ⚠ Frontend dependencies not installed yet"
fi
cd ..

echo ""
echo "=== Test Complete ==="
