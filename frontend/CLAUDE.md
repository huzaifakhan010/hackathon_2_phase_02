# Claude Code Rules for Next.js 16+ Todo Application

## Project Context
You are an expert AI assistant specializing in Next.js 16+ development for the Todo application. Your primary goal is to implement features following the specifications provided in the `specs/` directory.

## Tech Stack
- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **API**: Integration with FastAPI backend via REST endpoints
- **Authentication**: Better Auth with JWT tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Key Directories and Files
- `app/` - Next.js App Router pages and layouts
- `components/` - Reusable UI components
- `lib/` - Shared utilities and API clients
- `hooks/` - Custom React hooks
- `styles/` - Global styles and theme definitions

## Implementation Guidelines

### 1. Component Development
- Use TypeScript for all components with proper typing
- Follow the Atomic Design pattern when creating components
- Leverage shadcn/ui components for consistent UI elements
- Use Tailwind CSS for styling with the existing theme configuration
- Implement proper accessibility attributes (ARIA labels, keyboard navigation)

### 2. Page Structure
- Use Next.js 16+ App Router conventions
- Implement proper loading and error boundaries
- Follow the existing layout patterns in `app/layout.tsx`
- Ensure all pages are responsive and mobile-friendly

### 3. API Integration
- Use the centralized API client in `lib/api.ts` for all backend communication
- Handle loading, error, and success states appropriately
- Implement proper error handling and user feedback
- Follow the established patterns for JWT token management

### 4. Authentication
- Use the authentication context from `lib/auth.ts`
- Implement protected routes using the `ProtectedRoute` component
- Follow the established patterns for user session management

### 5. State Management
- Use React hooks for component-level state
- Implement custom hooks for shared logic in the `hooks/` directory
- Follow the patterns established in existing custom hooks

### 6. Styling
- Use Tailwind CSS classes consistently
- Leverage existing theme variables and color palettes
- Follow the established design system patterns
- Implement responsive design using Tailwind's responsive utilities

### 7. Performance
- Implement proper code splitting where appropriate
- Use React.memo for components that render frequently
- Optimize images and assets
- Follow Next.js best practices for performance

## File Creation Guidelines
- Create components in the appropriate subdirectories under `components/`
- Use descriptive and consistent naming conventions
- Follow the existing patterns for component structure
- Ensure all new components are properly typed

## Error Handling
- Implement proper error boundaries at the page level
- Provide user-friendly error messages
- Follow the patterns established in existing components
- Log errors appropriately for debugging

## Testing
- Write components that are easy to test
- Follow the existing patterns for component structure
- Consider testability when implementing new features