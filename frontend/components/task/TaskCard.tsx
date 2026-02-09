import { Task } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'todo':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card
      className={`transition-all hover:shadow-md cursor-pointer overflow-hidden ${
        task.isCompleted ? 'opacity-70' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-lg truncate">{task.title}</h3>
          <Badge className={`${getPriorityColor(task.priority)} ml-2`}>
            {task.priority}
          </Badge>
        </div>

        <p className="text-muted-foreground text-sm mt-2 line-clamp-2">
          {task.description || 'No description provided'}
        </p>

        <div className="mt-4 flex justify-between items-center">
          <Badge className={`${getStatusColor(task.status)} text-xs`}>
            {task.status.replace('-', ' ')}
          </Badge>

          {task.dueDate && (
            <span className="text-xs text-muted-foreground">
              Due: {formatDate(task.dueDate)}
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1">
          {task.tags.map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}