import { useState, useEffect } from 'react';
import { useAuth as useAuthProvider } from '@/lib/auth';
import { User } from '@/lib/types';

// Custom hook that wraps the auth context with additional functionality
export const useAuth = () => {
  const auth = useAuthProvider();
  const [loading, setLoading] = useState(true);

  // Additional authentication state and logic
  useEffect(() => {
    // Check if user is already authenticated when component mounts
    if (auth.isAuthenticated) {
      setLoading(false);
    } else {
      // Check for persisted session
      const checkSession = async () => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          try {
            // Here you might want to validate the token with the backend
            // For now, we'll just assume it's valid if it exists
            setLoading(false);
          } catch (error) {
            console.error('Session validation failed:', error);
            auth.logout(); // Clear invalid session
            setLoading(false);
          }
        } else {
          setLoading(false);
        }
      };

      checkSession();
    }
  }, [auth]);

  // Extended functionality
  const updateProfile = async (userData: Partial<User>) => {
    try {
      // In a real implementation, this would make an API call to update user profile
      auth.updateUser(userData);
      return { success: true, message: 'Profile updated successfully' };
    } catch (error) {
      console.error('Error updating profile:', error);
      return { success: false, message: 'Failed to update profile' };
    }
  };

  const changePassword = async (oldPassword: string, newPassword: string) => {
    try {
      // In a real implementation, this would make an API call to change password
      // This is a placeholder implementation
      return { success: true, message: 'Password changed successfully' };
    } catch (error) {
      console.error('Error changing password:', error);
      return { success: false, message: 'Failed to change password' };
    }
  };

  return {
    ...auth,
    loading,
    updateProfile,
    changePassword
  };
};