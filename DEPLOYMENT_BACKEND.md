# Backend Deployment Guide (Railway/Render/Fly.io)

## Environment Variables for Backend Hosting

Add these in your hosting platform's environment variables section:

### Required Environment Variables:
```
DATABASE_URL=postgresql://neondb_owner:npg_uM7h1HvgnycP@ep-shy-mud-a7cciz8p-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require

BETTER_AUTH_SECRET=MBPqy5RHUpm1AoRPM2mJqJoAz8Ea0aAE

CORS_ORIGINS=https://your-frontend-domain.vercel.app,http://localhost:3000

DEBUG=false
LOG_LEVEL=INFO
```

## Railway Deployment

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login and initialize:
```bash
railway login
cd backend
railway init
```

3. Add environment variables:
```bash
railway variables set DATABASE_URL="postgresql://..."
railway variables set BETTER_AUTH_SECRET="MBPqy5RHUpm1AoRPM2mJqJoAz8Ea0aAE"
railway variables set CORS_ORIGINS="https://your-frontend.vercel.app"
```

4. Deploy:
```bash
railway up
```

## Render Deployment

1. Create `render.yaml` in backend directory:
```yaml
services:
  - type: web
    name: hackathon-todo-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn src.main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: DATABASE_URL
        sync: false
      - key: BETTER_AUTH_SECRET
        sync: false
      - key: CORS_ORIGINS
        sync: false
```

2. Connect repo to Render
3. Add environment variables in Render dashboard
4. Deploy

## Fly.io Deployment

1. Install Fly CLI and login:
```bash
curl -L https://fly.io/install.sh | sh
fly auth login
```

2. Initialize:
```bash
cd backend
fly launch
```

3. Set secrets:
```bash
fly secrets set DATABASE_URL="postgresql://..."
fly secrets set BETTER_AUTH_SECRET="MBPqy5RHUpm1AoRPM2mJqJoAz8Ea0aAE"
fly secrets set CORS_ORIGINS="https://your-frontend.vercel.app"
```

4. Deploy:
```bash
fly deploy
```

## Security Checklist

- [ ] DATABASE_URL uses SSL (sslmode=require)
- [ ] BETTER_AUTH_SECRET is at least 32 characters
- [ ] CORS_ORIGINS includes only your frontend domains
- [ ] DEBUG is set to false in production
- [ ] Never commit .env to git
- [ ] Rotate BETTER_AUTH_SECRET periodically
- [ ] Use environment-specific secrets (dev/staging/prod)

## Health Check Endpoints

After deployment, verify:
```bash
curl https://your-backend.railway.app/health
curl https://your-backend.railway.app/api/docs
```
