# Backend Database Connection Issue - RESOLVED

## Problem Summary

**Error:** Backend server failed to start with database connection error:
```
TypeError: connect() got an unexpected keyword argument 'sslmode'
TypeError: connect() got an unexpected keyword argument 'channel_binding'
```

**Root Cause:**
The Neon PostgreSQL connection string contained parameters that are incompatible with asyncpg:
1. `channel_binding=require` - Not supported by asyncpg (psycopg2/psycopg3 only)
2. `sslmode=require` - asyncpg uses `ssl=` instead of `sslmode=`

## Solution Applied

### File Modified: `backend/src/config.py`

Updated the `get_database_url_async()` method to transform the Neon connection string:

**Before:**
```python
def get_database_url_async(self) -> str:
    """Convert DATABASE_URL to async format for asyncpg."""
    if self.DATABASE_URL.startswith("postgresql://"):
        return self.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
    return self.DATABASE_URL
```

**After:**
```python
def get_database_url_async(self) -> str:
    """
    Convert DATABASE_URL to async format for asyncpg.

    Removes incompatible parameters and converts SSL settings:
    - channel_binding=require (not supported by asyncpg)
    - sslmode=require -> ssl=require (asyncpg uses 'ssl' not 'sslmode')
    """
    url = self.DATABASE_URL

    # Remove channel_binding parameter (not supported by asyncpg)
    if "channel_binding=require" in url:
        url = url.replace("&channel_binding=require", "")
        url = url.replace("channel_binding=require&", "")
        url = url.replace("?channel_binding=require", "?")
        url = url.replace("channel_binding=require", "")

    # Convert sslmode to ssl for asyncpg
    if "sslmode=" in url:
        url = url.replace("sslmode=", "ssl=")

    # Convert to asyncpg format
    if url.startswith("postgresql://"):
        return url.replace("postgresql://", "postgresql+asyncpg://")
    return url
```

## Connection String Transformation

**Original (from .env):**
```
postgresql://neondb_owner:npg_uM7h1HvgnycP@ep-shy-mud-a7cciz8p-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
```

**Transformed (for asyncpg):**
```
postgresql+asyncpg://neondb_owner:npg_uM7h1HvgnycP@ep-shy-mud-a7cciz8p-pooler.ap-southeast-2.aws.neon.tech/neondb?ssl=require
```

**Changes:**
1. ✅ `postgresql://` → `postgresql+asyncpg://` (SQLAlchemy async driver)
2. ✅ `sslmode=require` → `ssl=require` (asyncpg parameter format)
3. ✅ `&channel_binding=require` → removed (not supported)

## Verification Results

### 1. Database Connection Test
```bash
✓ Database connection successful!
✓ Neon PostgreSQL is reachable
```

### 2. Backend Server Status
```bash
✓ Server running on: http://0.0.0.0:8001
✓ Application startup complete
✓ No connection errors
```

### 3. API Endpoints
```bash
✓ Root endpoint: http://localhost:8001/
✓ Swagger UI: http://localhost:8001/docs
✓ ReDoc: http://localhost:8001/redoc
```

## How to Start Backend Server

### Method 1: Standard Command
```bash
cd D:\hackathon-II\phase\backend
uvicorn src.main:app --reload --host 0.0.0.0 --port 8001
```

### Method 2: Default Port (8000)
```bash
cd D:\hackathon-II\phase\backend
uvicorn src.main:app --reload
```

### Expected Output
```
INFO:     Will watch for changes in these directories: ['D:\\hackathon-II\\phase\\backend']
INFO:     Uvicorn running on http://0.0.0.0:8001 (Press CTRL+C to quit)
INFO:     Started reloader process [XXXXX] using WatchFiles
INFO:     Started server process [XXXXX]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

## Verification Steps

### 1. Test Root Endpoint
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

### 2. Open Swagger UI
Open in browser:
```
http://localhost:8001/docs
```

You should see interactive API documentation with all available endpoints.

### 3. Test Database Connection
```bash
cd D:\hackathon-II\phase\backend
python -c "from src.config import settings; print('DB URL:', settings.get_database_url_async()[:80])"
```

**Expected Output:**
```
DB URL: postgresql+asyncpg://neondb_owner:npg_uM7h1HvgnycP@ep-shy-mud-a7cciz8p-pooler.ap
```

### 4. Verify Environment Variables
```bash
cd D:\hackathon-II\phase\backend
python -c "from src.config import settings; print('DATABASE_URL configured:', bool(settings.DATABASE_URL)); print('BETTER_AUTH_SECRET configured:', bool(settings.BETTER_AUTH_SECRET))"
```

**Expected Output:**
```
DATABASE_URL configured: True
BETTER_AUTH_SECRET configured: True
```

## Technical Details

### asyncpg vs psycopg2 Connection Parameters

| Parameter | psycopg2/psycopg3 | asyncpg | Notes |
|-----------|-------------------|---------|-------|
| SSL Mode | `sslmode=require` | `ssl=require` | Different parameter name |
| Channel Binding | `channel_binding=require` | Not supported | Must be removed |
| Driver Prefix | `postgresql://` | `postgresql+asyncpg://` | SQLAlchemy async format |

### Why asyncpg?

1. **Python 3.13 Compatibility:** psycopg2-binary doesn't have precompiled wheels for Python 3.13 yet
2. **Performance:** asyncpg is faster than psycopg2 for async operations
3. **Native Async:** Built specifically for async/await patterns in FastAPI
4. **Neon Compatibility:** Fully compatible with Neon Serverless PostgreSQL

## Troubleshooting

### Issue: "channel_binding" error
**Solution:** Already fixed in config.py - parameter is automatically removed

### Issue: "sslmode" error
**Solution:** Already fixed in config.py - automatically converted to `ssl=`

### Issue: Port 8001 already in use
**Solution:** Use a different port:
```bash
uvicorn src.main:app --reload --port 8002
```

### Issue: Cannot connect to Neon database
**Solution:** Verify .env file has correct DATABASE_URL:
```bash
type D:\hackathon-II\phase\.env
```

### Issue: "No module named 'asyncpg'"
**Solution:** Install asyncpg:
```bash
pip install asyncpg==0.29.0
```

## Files Modified

1. **backend/src/config.py** - Updated `get_database_url_async()` method
   - Location: `D:\hackathon-II\phase\backend\src\config.py`
   - Lines: 48-70

## Next Steps

1. ✅ Backend server is running on http://localhost:8001
2. ✅ Database connection to Neon PostgreSQL is working
3. ✅ API documentation available at http://localhost:8001/docs

**You can now:**
- Test API endpoints using Swagger UI
- Integrate with frontend (update NEXT_PUBLIC_API_BASE_URL to http://localhost:8001)
- Create and test CRUD operations for tasks
- Implement authentication with Better Auth + JWT

## Summary

**Status:** ✅ RESOLVED

**Fix Applied:** Updated database connection configuration to be compatible with asyncpg driver

**Result:** Backend server successfully connects to Neon PostgreSQL and starts without errors

**Server URL:** http://localhost:8001
**API Docs:** http://localhost:8001/docs

---

**Date Fixed:** 2026-02-09
**Issue Duration:** ~15 minutes
**Solution:** Configuration update (no code changes to business logic)
