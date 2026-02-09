import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up - TodoPro',
  description: 'Create your TodoPro account and start managing your tasks efficiently',
  openGraph: {
    title: 'Sign Up - TodoPro',
    description: 'Join TodoPro and boost your productivity',
    type: 'website',
  },
  robots: {
    index: false, // Don't index signup pages
    follow: true,
  },
};
