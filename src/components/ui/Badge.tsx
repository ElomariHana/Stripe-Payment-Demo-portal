'use client';
import { cn } from '@/lib/utils';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'blue' | 'purple' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  danger:  'bg-red-500/10    text-red-400    border-red-500/20',
  warning: 'bg-amber-500/10  text-amber-400  border-amber-500/20',
  blue:    'bg-blue-500/10   text-blue-400   border-blue-500/20',
  purple:  'bg-purple-500/10 text-purple-400 border-purple-500/20',
  default: 'bg-white/5       text-white/60   border-white/10',
};

const dotColors: Record<BadgeVariant, string> = {
  success: 'bg-emerald-400',
  danger:  'bg-red-400',
  warning: 'bg-amber-400',
  blue:    'bg-blue-400',
  purple:  'bg-purple-400',
  default: 'bg-white/60',
};

export function Badge({ variant = 'default', children, className, dot }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border',
        variantStyles[variant],
        className,
      )}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />
      )}
      {children}
    </span>
  );
}

export function statusToBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    completed: 'success',
    active:    'success',
    paid:      'success',
    failed:    'danger',
    cancelled: 'danger',
    past_due:  'warning',
    pending:   'warning',
    refunded:  'blue',
    trialing:  'purple',
  };
  return map[status] ?? 'default';
}
