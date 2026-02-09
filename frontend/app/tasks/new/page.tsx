'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Task } from '@/lib/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Navbar from '@/components/navigation/Navbar';
import TaskForm from '@/components/task/TaskForm';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import ErrorBoundary from '@/components/error/ErrorBoundary';

export default function NewTaskPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (task: Task) => {
    setLoading(true);
    setError('');

    try {
      // In a real implementation, this would make an API call to create the task
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Navigate back to the dashboard after successful creation
      router.push('/dashboard');
      router.refresh(); // Refresh to show the new task
    } catch (err) {
      setError('Failed to create task. Please try again.');
      console.error('Create task error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <ErrorBoundary>
      <ProtectedRoute>
        <div className="min-h-screen bg-background pt-16">
          <Navbar />

          <main
            id="main-content"
            className="container mx-auto py-8 px-4 max-w-2xl"
            role="main"
            aria-label="Create new task"
          >
            <div className="mb-8">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="mb-4"
                aria-label="Back to dashboard"
              >
                ← Back to Dashboard
              </Button>
              <h1 className="text-3xl font-bold">Create New Task</h1>
              <p className="text-muted-foreground">
                Fill in the details for your new task
              </p>
            </div>

            {error && (
              <div
                className="mb-6"
                role="alert"
                aria-live="assertive"
              >
                <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-md">
                  {error}
                </div>
              </div>
            )}

            <div className="bg-card rounded-lg border p-6">
              <TaskForm
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </main>
        </div>
      </ProtectedRoute>
    </ErrorBoundary>
  );
}