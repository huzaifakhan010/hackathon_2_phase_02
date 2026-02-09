# TodoPro - Beautiful & Professional Todo Application

A stunning, professional todo application with modern UI/UX built with Next.js 16+, TypeScript, and Tailwind CSS.

## Features

- **Beautiful UI**: Modern, minimalist design with elegant visual elements
- **Responsive Design**: Fully responsive with mobile-first approach
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Authentication**: Secure login/signup with Better Auth
- **Task Management**: Create, read, update, and delete tasks
- **Advanced Filtering**: Sort and filter tasks by status, priority, and tags
- **Smart Features**: Intelligent task prioritization and due date parsing
- **Accessibility**: Proper ARIA labels and keyboard navigation support

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **API**: Axios for HTTP requests with JWT authentication
- **Date Handling**: date-fns
- **UI Components**: Radix UI primitives

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

   Then update the values in `.env.local` with your actual configuration.

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
frontend/
├── app/                    # Next.js 16+ App Router pages
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Landing page
│   ├── login/page.tsx      # Login page
│   ├── signup/page.tsx     # Signup page
│   ├── dashboard/page.tsx  # Main dashboard
│   └── tasks/
│       ├── new/page.tsx    # Create new task
│       └── [id]/page.tsx   # Task detail/edit page
├── components/             # Reusable UI components
│   ├── ui/                 # Base UI components (buttons, cards, etc.)
│   ├── auth/               # Authentication components
│   ├── task/               # Task-specific components
│   ├── navigation/         # Navigation components
│   └── theme/              # Theme provider components
├── lib/                    # Utility functions and API client
├── hooks/                  # Custom React hooks
├── styles/                 # Global styles and themes
├── public/                 # Static assets
├── CLAUDE.md               # Claude development guidelines
├── QWEN.md                 # Qwen development guidelines
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── .env.example            # Environment variables template
```

## Environment Variables

The application requires the following environment variables:

- `NEXT_PUBLIC_API_BASE_URL`: Base URL for the backend API
- `NEXT_PUBLIC_BETTER_AUTH_URL`: URL for Better Auth (if different from API base)

## Scripts

- `npm run dev`: Start the development server
- `npm run build`: Build the application for production
- `npm run start`: Start the production server
- `npm run lint`: Run ESLint to check for linting errors

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.