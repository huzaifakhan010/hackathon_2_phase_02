# 🚀 Quick Reference - Environment Variables

## Daily Development Commands

### Start Backend (Terminal 1)
```bash
cd backend
.venv\Scripts\activate
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```
**URL:** http://localhost:8000
**Docs:** http://localhost:8000/api/docs

### Start Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
**URL:** http://localhost:3000

---

## Environment Variables Reference

### Backend (Private - Server Only)
| Variable | Location | Usage |
|----------|----------|-------|
| `DATABASE_URL` | `backend/src/config.py` | `settings.DATABASE_URL` |
| `BETTER_AUTH_SECRET` | `backend/src/auth/jwt.py` | `settings.BETTER_AUTH_SECRET` |
| `CORS_ORIGINS` | `backend/src/main.py` | `settings.get_cors_origins()` |

### Frontend (Public - Browser Exposed)
| Variable | Location | Usage |
|----------|----------|-------|
| `NEXT_PUBLIC_API_BASE_URL` | `frontend/lib/api.ts:5` | `process.env.NEXT_PUBLIC_API_BASE_URL` |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | `frontend/lib/auth.tsx` | `process.env.NEXT_PUBLIC_BETTER_AUTH_URL` |

---

## File Locations

```
phase/
├── .env                              # ✅ All environment variables (gitignored)
├── .env.example                      # ✅ Template for new developers
├── backend/src/config.py:37-40       # ✅ Loads from ../env with extra="ignore"
├── backend/src/database.py:17-18     # ✅ Uses settings.get_database_url_async()
├── frontend/next.config.js:23-26     # ✅ Exposes NEXT_PUBLIC_* vars
└── frontend/lib/api.ts:5             # ✅ Uses process.env.NEXT_PUBLIC_API_BASE_URL
```

---

## Quick Tests

### Test Backend Env Loading
```bash
cd backend
python -c "from src.config import settings; print('DATABASE_URL:', settings.DATABASE_URL[:50]); print('SECRET:', settings.BETTER_AUTH_SECRET[:10])"
```

### Test Backend API
```bash
curl http://localhost:8000/health
```

### Test Frontend Env (Browser Console)
```javascript
console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
```

---

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Backend: "Extra inputs not permitted" | ✅ Fixed: Added `extra = "ignore"` in config.py:40 |
| Frontend: Env vars undefined | Restart Next.js dev server |
| Database connection fails | Check DATABASE_URL and Neon status |
| CORS errors | Update CORS_ORIGINS in .env |

---

## Security Checklist

- [x] `.env` is gitignored
- [x] `BETTER_AUTH_SECRET` never exposed to frontend
- [x] `NEXT_PUBLIC_*` prefix used for frontend vars
- [x] Database uses SSL (`sslmode=require`)
- [ ] Rotate secrets for production deployment
- [ ] Use different secrets for dev/staging/prod

---

## Deployment URLs

**Frontend (Vercel):**
```
NEXT_PUBLIC_API_BASE_URL=https://your-backend.railway.app
NEXT_PUBLIC_BETTER_AUTH_URL=https://your-backend.railway.app
```

**Backend (Railway/Render):**
```
DATABASE_URL=postgresql://...
BETTER_AUTH_SECRET=MBPqy5RHUpm1AoRPM2mJqJoAz8Ea0aAE
CORS_ORIGINS=https://your-frontend.vercel.app,http://localhost:3000
```

---

## Documentation Files

- `ENV_SETUP_GUIDE.md` - Complete setup guide
- `DEPLOYMENT_FRONTEND.md` - Vercel deployment
- `DEPLOYMENT_BACKEND.md` - Railway/Render/Fly.io deployment
- `start-backend.bat` - Windows backend startup
- `start-frontend.bat` - Windows frontend startup
- `test-backend.bat` - API testing script

---

**Last Updated:** 2026-02-09
**Status:** ✅ Setup Complete & Verified
