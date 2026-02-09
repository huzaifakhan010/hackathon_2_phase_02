# Qwen Instructions for Next.js 16+ Todo Application

## Project Overview
This document provides specific instructions for implementing the Next.js 16+ Todo application. Follow the architecture and patterns established in the existing codebase.

## Architecture Guidelines

### 1. Next.js App Router
- Use the App Router pattern with `app/` directory structure
- Implement layouts with `layout.tsx` files
- Use `page.tsx` files for route handlers
- Leverage React Server Components where appropriate

### 2. Component Hierarchy
- Organize components in the `components/` directory
- Create subdirectories for different component types (ui, auth, task, navigation, etc.)
- Use composition to build complex UI from smaller components
- Follow React best practices for component design

### 3. Styling Approach
- Use Tailwind CSS utility classes for styling
- Leverage the existing theme configuration in `styles/`
- Use shadcn/ui components for consistent UI elements
- Implement responsive design with Tailwind's responsive prefixes

### 4. State Management
- Use React's built-in state management (useState, useEffect, etc.)
- Implement custom hooks for reusable logic
- Use context for global state (authentication, theme)
- Follow the patterns established in existing hooks

### 5. API Integration
- Use the API client in `lib/api.ts` for all backend communication
- Implement proper error handling and loading states
- Follow the established patterns for data fetching
- Handle authentication tokens automatically

## Implementation Patterns

### 1. Component Structure
```
ComponentName.tsx
- Use functional components with TypeScript
- Implement proper prop interfaces
- Use React.memo for performance when appropriate
- Follow the existing component patterns
```

### 2. Form Handling
- Use controlled components for form inputs
- Implement proper validation
- Handle loading and success states
- Provide user feedback for actions

### 3. Data Flow
- Follow unidirectional data flow
- Use props to pass data down the component tree
- Use callbacks to pass data up
- Implement proper error handling at each level

### 4. Accessibility
- Implement proper ARIA attributes
- Ensure keyboard navigation support
- Use semantic HTML elements
- Follow WCAG guidelines

## File Structure
Maintain the existing directory structure:
- `app/` - Next.js App Router pages and layouts
- `components/` - Reusable UI components
- `components/ui/` - Base UI components (buttons, cards, etc.)
- `components/auth/` - Authentication-related components
- `components/task/` - Task-specific components
- `components/navigation/` - Navigation components
- `components/theme/` - Theme-related components
- `lib/` - Utilities and API clients
- `hooks/` - Custom React hooks
- `styles/` - Global styles
- `public/` - Static assets

## Naming Conventions
- Use PascalCase for React components
- Use camelCase for functions and variables
- Use kebab-case for file names
- Use descriptive names that clearly indicate purpose

## Best Practices
- Write type-safe code with TypeScript
- Implement proper error boundaries
- Use lazy loading for non-critical components
- Optimize images and assets
- Follow Next.js performance recommendations
- Implement proper SEO practices