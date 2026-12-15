import { useOpenNow } from '../../hooks/useOpenNow';
import { cn } from '../../lib/cn';

interface OpenNowBadgeProps {
  compact?: boolean;
  className?: string;
}

export function OpenNowBadge({ compact = false, className }: OpenNowBadgeProps) {
  const status = useOpenNow();

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0',
        status.isOpen
          ? 'text-emerald-700 dark:text-emerald-300'
          : 'text-[#454E5E] dark:text-silver-400',
        className
      )}
      title={`${status.dayName}, ${status.timeText} — ${status.detail}`}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          status.isOpen ? 'bg-emerald-500' : 'bg-silver-500'
        )}
      />
      <span>{compact ? status.label : `${status.label} · ${status.timeText}`}</span>
    </span>
  );
}
