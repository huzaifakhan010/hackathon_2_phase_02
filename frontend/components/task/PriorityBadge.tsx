import { Badge } from '@/components/ui/Badge';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const getPriorityStyle = () => {
    switch (priority) {
      case 'urgent':
        return 'bg-destructive text-destructive-foreground hover:bg-destructive/80';
      case 'high':
        return 'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-100';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900 dark:text-yellow-100';
      case 'low':
        return 'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-100';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const getPriorityLabel = () => {
    switch (priority) {
      case 'urgent':
        return 'Urgent';
      case 'high':
        return 'High';
      case 'medium':
        return 'Medium';
      case 'low':
        return 'Low';
      default:
        return priority;
    }
  };

  return (
    <Badge className={getPriorityStyle()}>
      {getPriorityLabel()}
    </Badge>
  );
}