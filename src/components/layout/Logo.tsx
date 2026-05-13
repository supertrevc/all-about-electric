import Link from 'next/link';
import { Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  variant?: 'light' | 'dark';
  className?: string;
};

export function Logo({ variant = 'light', className }: LogoProps) {
  const isDark = variant === 'dark';
  return (
    <Link
      href="/"
      aria-label="All About Electric — Home"
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <span
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-lg transition-colors',
          isDark
            ? 'bg-accent text-ink'
            : 'bg-brand text-white group-hover:bg-brand-600',
        )}
        aria-hidden="true"
      >
        <Zap className="h-5 w-5" strokeWidth={2.5} fill="currentColor" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-extrabold tracking-tight text-base sm:text-lg',
            isDark ? 'text-white' : 'text-ink',
          )}
        >
          All About Electric
        </span>
        <span
          className={cn(
            'text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] mt-0.5',
            isDark ? 'text-white/60' : 'text-ink-muted',
          )}
        >
          Service &amp; Maintenance
        </span>
      </span>
    </Link>
  );
}
