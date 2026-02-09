'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MoonIcon, SunIcon, UserIcon, LogOutIcon, MenuIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16" role="navigation" aria-label="Main navigation">
          <div className="flex items-center space-x-4 md:space-x-10">
            <Link
              href="/"
              className="text-xl md:text-2xl font-bold flex items-center focus:outline-none focus:ring-2 focus:ring-primary rounded-md"
              aria-label="TodoPro home"
            >
              <span className="bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
                TodoPro
              </span>
            </Link>

            {isAuthenticated && (
              <div className="hidden md:flex space-x-6">
                <Link
                  href="/dashboard"
                  className="text-foreground/80 hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-md px-2 py-1"
                  aria-label="Go to dashboard"
                >
                  Dashboard
                </Link>
                <Link
                  href="/tasks/new"
                  className="text-foreground/80 hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-md px-2 py-1"
                  aria-label="Create new task"
                >
                  New Task
                </Link>
                <Link
                  href="/profile"
                  className="text-foreground/80 hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded-md px-2 py-1"
                  aria-label="View profile"
                >
                  Profile
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="focus:ring-2 focus:ring-primary"
            >
              {theme === 'dark' ? (
                <SunIcon className="h-5 w-5" aria-hidden="true" />
              ) : (
                <MoonIcon className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>

            {isAuthenticated ? (
              <>
                <div className="hidden md:block text-sm text-foreground/80 truncate max-w-[150px]">
                  Welcome, {user?.name || user?.email}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  aria-label="Logout"
                  className="hidden md:flex focus:ring-2 focus:ring-primary"
                >
                  <LogOutIcon className="h-5 w-5" aria-hidden="true" />
                </Button>

                {/* Mobile Menu Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileMenuOpen}
                  className="md:hidden focus:ring-2 focus:ring-primary"
                >
                  {mobileMenuOpen ? (
                    <XIcon className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <MenuIcon className="h-6 w-6" aria-hidden="true" />
                  )}
                </Button>
              </>
            ) : (
              <div className="flex space-x-2">
                <Button variant="ghost" asChild className="text-sm md:text-base">
                  <Link href="/login">Log in</Link>
                </Button>
                <Button asChild className="text-sm md:text-base">
                  <Link href="/signup">Sign up</Link>
                </Button>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu */}
        {isAuthenticated && mobileMenuOpen && (
          <div
            className="md:hidden py-4 border-t border-border"
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col space-y-3">
              <Link
                href="/dashboard"
                onClick={closeMobileMenu}
                className="text-foreground/80 hover:text-foreground transition-colors py-2 px-4 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary"
                role="menuitem"
              >
                Dashboard
              </Link>
              <Link
                href="/tasks/new"
                onClick={closeMobileMenu}
                className="text-foreground/80 hover:text-foreground transition-colors py-2 px-4 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary"
                role="menuitem"
              >
                New Task
              </Link>
              <Link
                href="/profile"
                onClick={closeMobileMenu}
                className="text-foreground/80 hover:text-foreground transition-colors py-2 px-4 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary"
                role="menuitem"
              >
                Profile
              </Link>
              <div className="pt-2 border-t border-border">
                <div className="text-sm text-foreground/60 px-4 py-2">
                  {user?.name || user?.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left text-foreground/80 hover:text-foreground transition-colors py-2 px-4 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary"
                  role="menuitem"
                >
                  <LogOutIcon className="h-4 w-4 inline mr-2" aria-hidden="true" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}