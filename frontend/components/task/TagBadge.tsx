import { Badge } from '@/components/ui/Badge';
import { X } from 'lucide-react';

interface TagBadgeProps {
  tag: string;
  onRemove?: (tag: string) => void;
  removable?: boolean;
}

export default function TagBadge({ tag, onRemove, removable = false }: TagBadgeProps) {
  return (
    <Badge variant="secondary" className="inline-flex items-center gap-1">
      {tag}
      {removable && onRemove && (
        <button
          type="button"
          onClick={() => onRemove(tag)}
          className="ml-1 rounded-full hover:bg-accent hover:text-accent-foreground"
          aria-label={`Remove ${tag} tag`}
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Badge>
  );
}