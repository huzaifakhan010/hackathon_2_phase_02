# Vercel Deployment Guide for Frontend

## Environment Variables in Vercel Dashboard

Add these in your Vercel project settings → Environment Variables:

### Production Environment Variables:
```
NEXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
NEXT_PUBLIC_BETTER_AUTH_URL=https://your-backend-api.com
```

### Preview/Development Environment Variables:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
```

## Deployment Steps:

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Set root directory to `frontend`
4. Add environment variables in Vercel dashboard
5. Deploy

## Vercel CLI Deployment:

```bash
cd frontend
vercel --prod
```

## Important Notes:
- NEVER add BETTER_AUTH_SECRET to Vercel (it's backend-only)
- Only NEXT_PUBLIC_* variables are exposed to the browser
- Update NEXT_PUBLIC_API_BASE_URL to your production backend URL
