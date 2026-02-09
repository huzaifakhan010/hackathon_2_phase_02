import { Alert, AlertTitle, AlertDescription } from '@/components/ui/Alert';
import { AlertTriangle } from 'lucide-react';

interface ErrorAlertProps {
  title?: string;
  message: string;
  className?: string;
}

export default function ErrorAlert({ title = 'Error', message, className }: ErrorAlertProps) {
  return (
    <Alert variant="destructive" className={className}>
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}