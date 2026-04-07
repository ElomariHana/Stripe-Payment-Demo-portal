'use client';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' };

export function Card({ children, className, hover, glow, padding = 'md' }: CardProps) {
  return (
    <div
      className={cn(
        'card',
        paddingMap[padding],
        hover && 'card-hover cursor-pointer',
        glow && 'border-brand-500/20 glow-accent',
        className,
      )}
    >
      {children}
    </div>
  );
}
