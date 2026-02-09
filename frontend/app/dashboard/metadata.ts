import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard - TodoPro',
  description: 'Manage your tasks, track progress, and stay organized with TodoPro dashboard',
  openGraph: {
    title: 'Dashboard - TodoPro',
    description: 'Your personal task management dashboard',
    type: 'website',
  },
  robots: {
    index: false, // Don't index authenticated pages
    follow: false,
  },
};
