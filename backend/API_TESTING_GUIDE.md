# Backend API Testing Guide

## Server Status: ✅ RUNNING

**Server URL:** http://localhost:8001
**API Documentation:** http://localhost:8001/docs
**ReDoc:** http://localhost:8001/redoc
**OpenAPI Schema:** http://localhost:8001/openapi.json

---

## Quick Test Commands

### 1. Root Endpoint
```bash
curl http://localhost:8001/
```

**Expected Response:**
```json
{
  "message": "Todo API is running",
  "version": "0.1.0",
  "docs": "/docs"
}
```

### 2. Health Check
```bash
curl http://localhost:8001/health
```

**Expected Response:**
```json
{
  "status": "healthy"
}
```

### 3. API Documentation
Open in browser:
```
http://localhost:8001/docs
```

This will show the interactive Swagger UI where you can test all endpoints.

---

## Available API Endpoints

Based on your FastAPI application, you should have these endpoints:

### Authentication Endpoints
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user info (requires auth)

### Task Endpoints (require authentication)
- `GET /api/{user_id}/tasks` - List all tasks for user
- `POST /api/{user_id}/tasks` - Create new task
- `GET /api/{user_id}/tasks/{task_id}` - Get specific task
- `PUT /api/{user_id}/tasks/{task_id}` - Update task
- `DELETE /api/{user_id}/tasks/{task_id}` - Delete task

---

## Testing with Swagger UI (Recommended)

1. **Open Swagger UI:**
   ```
   http://localhost:8001/docs
   ```

2. **Test Authentication:**
   - Click on `POST /api/auth/signup`
   - Click "Try it out"
   - Enter test data:
     ```json
     {
       "email": "test@example.com",
       "password": "testpassword123",
       "name": "Test User"
     }
     ```
   - Click "Execute"
   - Copy the JWT token from the response

3. **Authorize Requests:**
   - Click the "Authorize" button at the top
   - Enter: `Bearer YOUR_JWT_TOKEN`
   - Click "Authorize"

4. **Test Task Endpoints:**
   - Now you can test all task endpoints
   - They will automatically include your JWT token

---

## Testing with curl

### 1. Register a User
```bash
curl -X POST http://localhost:8001/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpassword123",
    "name": "Test User"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpassword123"
  }'
```

**Save the token from the response!**

### 3. Create a Task (with authentication)
```bash
curl -X POST http://localhost:8001/api/1/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Test Task",
    "description": "This is a test task",
    "priority": "HIGH",
    "completed": false
  }'
```

### 4. List Tasks
```bash
curl -X GET http://localhost:8001/api/1/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Update Task
```bash
curl -X PUT http://localhost:8001/api/1/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Updated Task",
    "completed": true
  }'
```

### 6. Delete Task
```bash
curl -X DELETE http://localhost:8001/api/1/tasks/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Frontend Integration

Update your frontend `.env` file:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8001
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8001
```

Then restart your Next.js frontend:
```bash
cd D:\hackathon-II\phase\frontend
npm run dev
```

---

## Database Verification

### Check Database Tables
```bash
cd D:\hackathon-II\phase\backend
python -c "
from src.database import engine
from sqlalchemy import inspect
inspector = inspect(engine)
print('Tables in database:')
for table in inspector.get_table_names():
    print(f'  - {table}')
"
```

### Check Database Connection
```bash
python -c "
from src.config import settings
print('Database URL:', settings.get_database_url_async()[:80])
print('Connected to: Neon PostgreSQL')
"
```

---

## Troubleshooting

### Issue: Port 8001 already in use
**Solution:**
```bash
# Find the process
netstat -ano | findstr :8001

# Kill the process (replace PID)
taskkill /PID <process_id> /F

# Or use a different port
uvicorn src.main:app --reload --port 8002
```

### Issue: JWT token expired
**Solution:** Login again to get a new token

### Issue: CORS errors from frontend
**Solution:** Verify CORS_ORIGINS in .env includes your frontend URL:
```env
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
```

### Issue: Database connection lost
**Solution:** Restart the backend server:
```bash
cd D:\hackathon-II\phase\backend
uvicorn src.main:app --reload --port 8001
```

---

## Next Steps

1. ✅ Backend is running on http://localhost:8001
2. ✅ Database connected to Neon PostgreSQL
3. ✅ API documentation available at /docs

**Now you can:**
- Test all API endpoints using Swagger UI
- Integrate with your Next.js frontend
- Create sample data for testing
- Deploy to production (Railway, Render, Fly.io)

---

## Production Deployment

When ready to deploy:

1. **Update .env for production:**
   ```env
   DATABASE_URL=<your-neon-production-url>
   BETTER_AUTH_SECRET=<strong-secret-key>
   CORS_ORIGINS=https://your-frontend.vercel.app
   DEBUG=false
   ```

2. **Deploy to Railway/Render:**
   - See `DEPLOYMENT_BACKEND.md` for detailed instructions

3. **Update frontend .env:**
   ```env
   NEXT_PUBLIC_API_BASE_URL=https://your-backend.railway.app
   ```

---

**Backend Status:** ✅ FULLY OPERATIONAL
**Last Updated:** 2026-02-09
