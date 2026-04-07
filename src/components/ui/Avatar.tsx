'use client';
import { cn, getInitials } from '@/lib/utils';

interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = { xs: 'w-6 h-6 text-[10px]', sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-12 h-12 text-base' };

const colorPalette = [
  'from-brand-600 to-brand-400',
  'from-purple-600 to-purple-400',
  'from-emerald-600 to-emerald-400',
  'from-amber-600 to-amber-400',
  'from-rose-600 to-rose-400',
  'from-cyan-600 to-cyan-400',
];

function hashColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % colorPalette.length;
  return colorPalette[h];
}

export function Avatar({ name, size = 'md', className }: AvatarProps) {
  const gradient = hashColor(name);
  return (
    <div
      className={cn(
        'rounded-full bg-gradient-to-br flex items-center justify-center font-display font-bold text-white shrink-0',
        gradient,
        sizes[size],
        className,
      )}
    >
      {getInitials(name)}
    </div>
  );
}
