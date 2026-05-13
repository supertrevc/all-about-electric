import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-ink/5 bg-white p-6 sm:p-8 shadow-card transition-all duration-300',
        hover && 'hover:shadow-lift hover:border-brand/20 hover:-translate-y-0.5',
        className,
      )}
    >
      {children}
    </div>
  );
}
