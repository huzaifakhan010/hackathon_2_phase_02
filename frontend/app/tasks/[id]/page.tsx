'use client';

import { useState, useEffect, memo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Task } from '@/lib/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Navbar from '@/components/navigation/Navbar';
import TaskForm from '@/components/task/TaskForm';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import TaskCard from '@/components/task/TaskCard';
import ErrorBoundary from '@/components/error/ErrorBoundary';

// Sanitize user input to prevent XSS attacks
const sanitizeInput = (input: string): string => {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

export default function TaskDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  // In a real implementation, this would fetch the task from the API
  useEffect(() => {
    const fetchTask = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          // Mock task data - in a real app, this would come from an API
          const mockTask: Task = {
            id: id as string,
            title: 'Complete project proposal',
            description: 'Finish the project proposal document and submit to the team',
            status: 'in-progress',
            priority: 'high',
            tags: ['work', 'important'],
            dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: user?.id || '',
            isCompleted: false,
          };

          setTask(mockTask);
          setLoading(false);
        }, 800);
      } catch (err) {
        setError('Failed to load task');
        setLoading(false);
        console.error('Task detail error:', err);
      }
    };

    if (user && id) {
      fetchTask();
    }
  }, [user, id]);

  const handleUpdate = async (updatedTask: Task) => {
    try {
      // In a real implementation, this would make an API call to update the task
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      setTask(updatedTask);
      setEditing(false);
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Update task error:', err);
    }
  };

  const handleCancel = () => {
    if (editing) {
      setEditing(false);
    } else {
      router.push('/dashboard');
    }
  };

  const handleEditClick = () => {
    setEditing(true);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        // In a real implementation, this would make an API call to delete the task
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Navigate back to dashboard after deletion
        router.push('/dashboard');
      } catch (err) {
        setError('Failed to delete task. Please try again.');
        console.error('Delete task error:', err);
      }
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

  if (!task) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background pt-16">
          <Navbar />
          <div className="container mx-auto py-8 px-4">
            <div className="text-center py-12">
              <h2 className="text-2xl font-bold mb-2">Task not found</h2>
              <p className="text-muted-foreground mb-6">The requested task could not be found.</p>
              <Button onClick={() => router.push('/dashboard')}>
                Back to Dashboard
              </Button>
            </div>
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
            className="container mx-auto py-8 px-4 max-w-2xl"
            role="main"
            aria-label="Task details"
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

              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-bold">Task Details</h1>
                  <p className="text-muted-foreground">
                    Manage your task information
                  </p>
                </div>

                {!editing && (
                  <div className="flex space-x-2">
                    <Button
                      onClick={handleEditClick}
                      variant="outline"
                      aria-label="Edit task"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={handleDelete}
                      variant="destructive"
                      aria-label="Delete task"
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </div>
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

            {editing ? (
              <div className="bg-card rounded-lg border p-6">
                <TaskForm
                  task={task}
                  onSubmit={handleUpdate}
                  onCancel={handleCancel}
                />
              </div>
            ) : (
              <div className="bg-card rounded-lg border p-6">
                <TaskCard task={task} />

                <div className="mt-6 pt-6 border-t">
                  <h3 className="font-medium mb-2">Description</h3>
                  <p className="text-muted-foreground">
                    {task.description || 'No description provided'}
                  </p>

                  <div className="mt-6 flex space-x-2">
                    <Button onClick={handleEditClick}>
                      Edit Task
                    </Button>
                    <Button onClick={handleCancel} variant="outline">
                      Back to Dashboard
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </ProtectedRoute>
    </ErrorBoundary>
  );
}