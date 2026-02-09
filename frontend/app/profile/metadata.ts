import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Profile Settings - TodoPro',
  description: 'Manage your TodoPro profile, preferences, and account settings',
  openGraph: {
    title: 'Profile Settings - TodoPro',
    description: 'Customize your TodoPro experience',
    type: 'website',
  },
  robots: {
    index: false, // Don't index profile pages
    follow: false,
  },
};
