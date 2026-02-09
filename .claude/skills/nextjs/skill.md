# Next.js Development Skill

## Overview
Next.js is a React-based full-stack web development framework that enables functionality such as hybrid static & server rendering, TypeScript support, smart bundling, route pre-fetching, and more. This skill covers best practices for developing applications using Next.js.

## Key Concepts
- React-based framework for building production-ready web applications
- Server-Side Rendering (SSR), Static Site Generation (SSG), and Client-Side Rendering (CSR)
- File-based routing system with automatic code splitting
- Built-in API routes for backend functionality
- Image optimization and asset serving
- Automatic HTTPS and deployment capabilities

## Best Practices
- Use the App Router (app directory) for new projects
- Leverage React Server Components for improved performance
- Implement proper error boundaries with error.tsx
- Use loading.tsx for loading states
- Implement catch-all routes when needed
- Optimize images with the built-in Image component
- Use metadata files for SEO

## Common Patterns
- Layouts and templates in the app directory
- Route handlers for API endpoints
- Middleware for request processing
- Client components using 'use client' directive
- Server actions and mutations
- Streaming and Suspense boundaries

## File Structure
```
my-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── /api/
│   │   └── route.ts
│   └── /dashboard/
│       ├── page.tsx
│       └── layout.tsx
├── components/
├── lib/
└── public/
```

## Commands
- `npx create-next-app@latest` - Create a new Next.js application
- `npm run dev` - Start development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server

## Integration Points
- Works seamlessly with React ecosystem
- Integrates with popular styling solutions (Tailwind CSS, CSS Modules, Styled Components)
- Database integration through API routes or external services
- Third-party service integration via API routes
- Deployment platforms: Vercel, Netlify, AWS, etc.