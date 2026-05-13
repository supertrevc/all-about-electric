import { forwardRef } from 'react';
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FieldWrapperProps = {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
};

export function FieldWrapper({ label, htmlFor, required, error, hint, children }: FieldWrapperProps) {
  const describedById = hint || error ? `${htmlFor}-desc` : undefined;
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink mb-1.5">
        {label}
        {required && (
          <span className="ml-1 text-accent-400" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {(hint || error) && (
        <p
          id={describedById}
          className={cn('mt-1.5 text-sm', error ? 'text-red-600' : 'text-ink-muted')}
          role={error ? 'alert' : undefined}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}

const fieldBase =
  'block w-full rounded-lg border bg-white px-4 py-2.5 text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0 focus:border-brand disabled:opacity-60';

type InputProps = InputHTMLAttributes<HTMLInputElement> & { error?: boolean };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, error, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        fieldBase,
        error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-ink/15',
        className,
      )}
      {...rest}
    />
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: boolean };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, error, rows = 5, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        fieldBase,
        'resize-y',
        error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-ink/15',
        className,
      )}
      {...rest}
    />
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { error?: boolean };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, error, children, ...rest },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        fieldBase,
        'appearance-none bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2020%2020%27%20fill=%27%2364748B%27%3E%3Cpath%20fill-rule=%27evenodd%27%20d=%27M5.23%207.21a.75.75%200%20011.06.02L10%2011.06l3.71-3.83a.75.75%200%20111.08%201.04l-4.25%204.4a.75.75%200%2001-1.08%200l-4.25-4.4a.75.75%200%2001.02-1.06z%27%20clip-rule=%27evenodd%27/%3E%3C/svg%3E")] bg-no-repeat bg-[length:20px_20px] bg-[position:right_0.875rem_center] pr-10',
        error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-ink/15',
        className,
      )}
      {...rest}
    >
      {children}
    </select>
  );
});
