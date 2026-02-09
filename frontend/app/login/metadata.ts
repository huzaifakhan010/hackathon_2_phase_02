import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login - TodoPro',
  description: 'Sign in to your TodoPro account to manage your tasks and boost productivity',
  openGraph: {
    title: 'Login - TodoPro',
    description: 'Sign in to your TodoPro account',
    type: 'website',
  },
  robots: {
    index: false, // Don't index login pages
    follow: true,
  },
};
