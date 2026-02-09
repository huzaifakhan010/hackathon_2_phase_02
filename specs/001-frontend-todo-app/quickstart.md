# Frontend Quickstart Guide

## Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager
- Access to the backend API (FastAPI server running)

## Setup Instructions

### 1. Clone and Navigate
```bash
# If not already in the project
cd frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Environment Configuration
Create a `.env.local` file in the frontend root directory:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
DATABASE_URL=your_database_url_here
BETTER_AUTH_SECRET=your_auth_secret_here
```

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

The application will be available at http://localhost:3000

## Project Structure
```
frontend/
├── app/                    # Next.js 16+ App Router pages
├── components/             # Reusable UI components
├── lib/                    # Utility functions and shared logic
├── styles/                 # Global styling
├── hooks/                  # Custom React hooks
├── public/                 # Static assets
├── CLAUDE.md               # Claude Code instructions
└── QWEN.md                 # Qwen instructions
```

## Key Development Patterns

### Component Development
- Create reusable components in the `components/` directory
- Follow the shadcn/ui design system for consistency
- Use TypeScript for all component props

### API Integration
- Use the centralized API client in `lib/api.ts` for all backend communication
- All API calls should include JWT token handling automatically
- Handle loading states and error states appropriately

### Authentication Flow
- Protect routes using the authentication wrapper
- Use the `useAuth` hook to access authentication state
- Redirect unauthenticated users to login page

### Theming
- Use the theme provider to manage light/dark mode
- Access theme variables through CSS custom properties
- Store user theme preferences in localStorage

## Testing
```bash
# Run unit tests
npm run test
# or
yarn test

# Run end-to-end tests
npm run test:e2e
# or
yarn test:e2e
```

## Building for Production
```bash
npm run build
# or
yarn build
```

## Deployment
The application is configured for Vercel deployment:
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch