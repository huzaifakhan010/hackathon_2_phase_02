'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, UserPreferences } from '@/lib/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Navbar from '@/components/navigation/Navbar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/Select';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import ErrorBoundary from '@/components/error/ErrorBoundary';

export default function ProfilePage() {
  const router = useRouter();
  const { user, updateProfile, changePassword } = useAuth();
  const { updatePreferences } = useTheme();
  const [profileData, setProfileData] = useState<Partial<User>>({});
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [preferences, setPreferences] = useState<UserPreferences>({
    theme: 'system',
    notifications: true,
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
  });
  const [loading, setLoading] = useState(true);
  const [saveMessage, setSaveMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name,
        email: user.email,
      });

      // Load user preferences from localStorage
      const userPrefsStr = localStorage.getItem('user_preferences');
      if (userPrefsStr) {
        try {
          const parsedPrefs = JSON.parse(userPrefsStr);
          setPreferences(parsedPrefs);
        } catch (e) {
          console.error('Error parsing user preferences:', e);
        }
      }
      setLoading(false);
    }
  }, [user]);

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreferenceChange = (name: keyof UserPreferences, value: any) => {
    setPreferences(prev => ({
      ...prev,
      [name]: value
    }));

    // Update theme preference immediately
    if (name === 'theme') {
      updatePreferences({ [name]: value });
    }
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaveMessage('');

    try {
      const result = await updateProfile(profileData);
      if (result.success) {
        setSaveMessage(result.message);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to update profile. Please try again.');
      console.error('Profile update error:', err);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaveMessage('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setError('New password must be at least 6 characters');
      return;
    }

    try {
      const result = await changePassword(passwordData.oldPassword, passwordData.newPassword);
      if (result.success) {
        setSaveMessage(result.message);
        // Reset form
        setPasswordData({
          oldPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('Failed to change password. Please try again.');
      console.error('Password change error:', err);
    }
  };

  const handlePreferencesSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaveMessage('');

    try {
      // Update preferences in localStorage
      localStorage.setItem('user_preferences', JSON.stringify(preferences));
      updatePreferences(preferences);
      setSaveMessage('Preferences saved successfully!');
    } catch (err) {
      setError('Failed to save preferences. Please try again.');
      console.error('Preferences update error:', err);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background pt-16">
          <Navbar />
          <div className="container mx-auto py-8 px-4 flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ErrorBoundary>
      <ProtectedRoute>
        <div className="min-h-screen bg-background pt-16">
          <Navbar />

          <main
            id="main-content"
            className="container mx-auto py-8 px-4 max-w-3xl"
            role="main"
            aria-label="Profile settings"
          >
            <div className="mb-8">
              <Button
                variant="outline"
                onClick={() => router.push('/dashboard')}
                className="mb-4"
                aria-label="Back to dashboard"
              >
                ← Back to Dashboard
              </Button>
              <h1 className="text-3xl font-bold">Profile Settings</h1>
              <p className="text-muted-foreground">
                Manage your account settings and preferences
              </p>
            </div>

            {(error || saveMessage) && (
              <div className="mb-6">
                {error && (
                  <div
                    className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-md mb-2"
                    role="alert"
                    aria-live="assertive"
                  >
                    {error}
                  </div>
                )}
                {saveMessage && (
                  <div
                    className="p-3 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400 rounded-md"
                    role="status"
                    aria-live="polite"
                  >
                    {saveMessage}
                  </div>
                )}
              </div>
            )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Profile Information Section */}
            <div className="bg-card rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Profile Information</h2>

              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={profileData.name || ''}
                    onChange={handleProfileChange}
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={profileData.email || ''}
                    onChange={handleProfileChange}
                    placeholder="your@email.com"
                    disabled
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Email cannot be changed. Contact support if you need to update it.
                  </p>
                </div>

                <Button type="submit">Update Profile</Button>
              </form>
            </div>

            {/* Password Change Section */}
            <div className="bg-card rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Change Password</h2>

              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="oldPassword">Current Password</Label>
                  <Input
                    id="oldPassword"
                    name="oldPassword"
                    type="password"
                    value={passwordData.oldPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                  />
                </div>

                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                  />
                </div>

                <Button type="submit">Change Password</Button>
              </form>
            </div>

            {/* Preferences Section */}
            <div className="bg-card rounded-lg border p-6 lg:col-span-2">
              <h2 className="text-xl font-semibold mb-4">Preferences</h2>

              <form onSubmit={handlePreferencesSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="theme">Theme</Label>
                    <Select
                      value={preferences.theme}
                      onValueChange={(value) => handlePreferenceChange('theme', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select theme" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="notifications">Notifications</Label>
                    <Select
                      value={preferences.notifications.toString()}
                      onValueChange={(value) => handlePreferenceChange('notifications', value === 'true')}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Enabled</SelectItem>
                        <SelectItem value="false">Disabled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Select
                      value={preferences.language}
                      onValueChange={(value) => handlePreferenceChange('language', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timeFormat">Time Format</Label>
                    <Select
                      value={preferences.timeFormat}
                      onValueChange={(value) => handlePreferenceChange('timeFormat', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select time format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                        <SelectItem value="24h">24-hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button type="submit">Save Preferences</Button>
              </form>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
    </ErrorBoundary>
  );
}