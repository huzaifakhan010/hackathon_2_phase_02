import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="container mx-auto py-6 px-4">
        <nav className="flex justify-between items-center">
          <div className="text-2xl font-bold">TodoPro</div>
          <div className="space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto py-12 px-4">
        <section className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Beautiful & Professional Task Management
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Experience the most elegant and user-friendly todo application with modern UI/UX,
            powerful features, and seamless cross-device synchronization.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/login">Log In</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="container mx-auto py-6 px-4 mt-12 border-t">
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} TodoPro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}