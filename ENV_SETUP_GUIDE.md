# Environment Variables Setup - Quick Start Guide

## ✅ Setup Complete!

Your environment variables are now properly configured for the monorepo.

## 📁 File Structure

```
hackathon-II/phase/
├── .env                          # ✅ Root env file (gitignored)
├── .env.example                  # ✅ Template for new developers
├── .gitignore                    # ✅ Already ignores .env files
├── backend/
│   └── src/
│       ├── config.py             # ✅ Loads from ../env
│       └── database.py           # ✅ Uses settings.DATABASE_URL
└── frontend/
    ├── next.config.js            # ✅ Exposes NEXT_PUBLIC_* vars
    └── lib/
        └── api.ts                # ✅ Uses process.env.NEXT_PUBLIC_API_BASE_URL
```

## 🔑 Environment Variables Explained

### Backend-Only (Private - Never Exposed to Browser)
- `DATABASE_URL` - Neon PostgreSQL connection string
- `BETTER_AUTH_SECRET` - JWT signing secret (32+ chars)
- `CORS_ORIGINS` - Allowed frontend origins

### Frontend-Only (Public - Exposed to Browser)
- `NEXT_PUBLIC_API_BASE_URL` - Backend API URL
- `NEXT_PUBLIC_BETTER_AUTH_URL` - Better Auth URL

## 🚀 How to Start Development

### Option 1: Windows (Double-click)
1. Double-click `start-backend.bat` to start backend
2. Double-click `start-frontend.bat` to start frontend

### Option 2: Terminal Commands

**Backend (Terminal 1):**
```bash
cd backend
python -m venv .venv                    # If not created
.venv\Scripts\activate                  # Windows
# source .venv/bin/activate             # Mac/Linux
pip install -r requirements.txt         # If not installed
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (Terminal 2):**
```bash
cd frontend
npm install                             # If not installed
npm run dev
```

## 🧪 Verify Setup

### 1. Check Backend Environment Loading
```bash
cd backend
python -c "from src.config import settings; print('✓ DATABASE_URL:', settings.DATABASE_URL[:50]); print('✓ BETTER_AUTH_SECRET:', settings.BETTER_AUTH_SECRET[:10])"
```

Expected output:
```
✓ DATABASE_URL: postgresql://neondb_owner:npg_uM7h1HvgnycP@ep-shy-...
✓ BETTER_AUTH_SECRET: MBPqy5RHUp...
```

### 2. Check Backend API
```bash
curl http://localhost:8000/health
curl http://localhost:8000/api/docs
```

### 3. Check Frontend
Open browser: http://localhost:3000

Open DevTools Console and run:
```javascript
console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
```

## 📝 Code Usage Examples

### Backend: Access Environment Variables

```python
# In any backend file
from src.config import settings

# Use the settings
database_url = settings.DATABASE_URL
secret = settings.BETTER_AUTH_SECRET
cors_origins = settings.get_cors_origins()  # Returns list
```

### Frontend: Access Environment Variables

```typescript
// In any component or file
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const authUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL;

// Example: API client (already implemented in lib/api.ts)
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
```

## 🔒 Security Best Practices

✅ **DO:**
- Keep `.env` in `.gitignore`
- Use `NEXT_PUBLIC_` prefix for frontend vars
- Rotate `BETTER_AUTH_SECRET` periodically
- Use different secrets for dev/staging/prod
- Use SSL for database connections

❌ **DON'T:**
- Commit `.env` to git
- Expose `BETTER_AUTH_SECRET` to frontend
- Hardcode secrets in code
- Share `.env` file publicly
- Use weak secrets (< 32 chars)

## 🚢 Deployment

### Frontend (Vercel)
See `DEPLOYMENT_FRONTEND.md` for detailed instructions.

**Quick steps:**
1. Add env vars in Vercel dashboard:
   - `NEXT_PUBLIC_API_BASE_URL=https://your-backend.com`
   - `NEXT_PUBLIC_BETTER_AUTH_URL=https://your-backend.com`
2. Deploy: `vercel --prod`

### Backend (Railway/Render/Fly.io)
See `DEPLOYMENT_BACKEND.md` for detailed instructions.

**Quick steps:**
1. Add env vars in hosting platform:
   - `DATABASE_URL=postgresql://...`
   - `BETTER_AUTH_SECRET=...`
   - `CORS_ORIGINS=https://your-frontend.vercel.app`
2. Deploy

## 🐛 Troubleshooting

### Backend: "ValidationError: Extra inputs are not permitted"
**Solution:** Already fixed! `config.py` now has `extra = "ignore"` to ignore frontend vars.

### Frontend: Environment variables are undefined
**Solution:**
- Restart Next.js dev server after changing `.env`
- Ensure variables have `NEXT_PUBLIC_` prefix
- Check `next.config.js` includes the variables

### Backend: "Cannot find .env file"
**Solution:**
- Ensure `.env` exists in root directory
- Check `config.py` has `env_file = "../.env"`

### Database connection fails
**Solution:**
- Verify `DATABASE_URL` in `.env` is correct
- Check Neon database is active
- Ensure SSL mode is enabled

## 📚 Additional Resources

- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
- [Pydantic Settings](https://docs.pydantic.dev/latest/concepts/pydantic_settings/)
- [FastAPI Configuration](https://fastapi.tiangolo.com/advanced/settings/)
- [Neon PostgreSQL](https://neon.tech/docs/introduction)

## ✨ What's Next?

1. Start both servers
2. Test authentication flow
3. Create your first todo
4. Deploy to production

---

**Setup completed by Claude Code** 🤖
