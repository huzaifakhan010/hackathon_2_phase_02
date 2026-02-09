'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Navbar from '@/components/navigation/Navbar';
import { Task } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // In a real implementation, this would fetch tasks from the API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          setTasks([
            {
              id: '1',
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
            },
            {
              id: '2',
              title: 'Buy groceries',
              description: 'Get milk, bread, eggs, and fruits',
              status: 'todo',
              priority: 'medium',
              tags: ['personal'],
              dueDate: null,
              createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
              updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
              userId: user?.id || '',
              isCompleted: false,
            },
          ]);
          setLoading(false);
        }, 800);
      } catch (err) {
        setError('Failed to load tasks');
        setLoading(false);
        console.error('Dashboard error:', err);
      }
    };

    if (user) {
      fetchTasks();
    }
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background pt-16">
        <Navbar />

        <main
          id="main-content"
          className="container mx-auto py-6 md:py-8 px-4"
          role="main"
          aria-label="Dashboard"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
              <p className="text-sm md:text-base text-muted-foreground mt-1">
                Welcome back, {user?.name || user?.email}! Here's what's happening today.
              </p>
            </div>
            <Button asChild className="w-full sm:w-auto">
              <Link href="/tasks/new" aria-label="Create a new task">
                <PlusCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                New Task
              </Link>
            </Button>
          </div>

          {error && (
            <div
              className="p-4 mb-6 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400 rounded-md"
              role="alert"
              aria-live="polite"
            >
              {error}
            </div>
          )}

          {loading ? (
            <div
              className="flex justify-center items-center h-64"
              role="status"
              aria-live="polite"
              aria-label="Loading tasks"
            >
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="sr-only">Loading tasks...</span>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
              role="list"
              aria-label="Task list"
            >
              {tasks.map((task) => (
                <article
                  key={task.id}
                  className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow focus-within:ring-2 focus-within:ring-primary"
                  role="listitem"
                >
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-semibold text-base md:text-lg break-words">{task.title}</h3>
                    <span
                      className={`px-2 py-1 text-xs rounded-full whitespace-nowrap flex-shrink-0 ${
                        task.priority === 'high' || task.priority === 'urgent'
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          : task.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      }`}
                      aria-label={`Priority: ${task.priority}`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-sm mt-2 mb-4 line-clamp-2">
                    {task.description || 'No description provided'}
                  </p>

                  <div className="flex flex-wrap justify-between items-center text-xs md:text-sm gap-2">
                    <span className="capitalize" aria-label={`Status: ${task.status.replace('-', ' ')}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                    {task.dueDate && (
                      <time
                        className="text-muted-foreground"
                        dateTime={new Date(task.dueDate).toISOString()}
                        aria-label={`Due date: ${new Date(task.dueDate).toLocaleDateString()}`}
                      >
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </time>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {task.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded"
                        aria-label={`Tag: ${tag}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/tasks/${task.id}`}
                    className="mt-4 inline-block text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary rounded"
                    aria-label={`View details for ${task.title}`}
                  >
                    View details →
                  </Link>
                </article>
              ))}

              {tasks.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <h3 className="text-lg font-medium">No tasks yet</h3>
                  <p className="text-muted-foreground mt-2">
                    Get started by creating your first task!
                  </p>
                  <Button className="mt-4" asChild>
                    <Link href="/tasks/new">Create Task</Link>
                  </Button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}