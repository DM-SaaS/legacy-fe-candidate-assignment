import React from 'react';
import { cn } from '../../utils/cn';

// Variants: primary (brand), secondary (subtle), outline, danger, ghost
// Sizes: sm, md, lg
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  full?: boolean;
}

const base =
  'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500 disabled:opacity-50 disabled:pointer-events-none select-none shadow-sm';

const variants: Record<string, string> = {
  primary: 'bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white',
  secondary:
    'bg-slate-800/70 hover:bg-slate-700/80 active:bg-slate-800 text-slate-100 backdrop-blur border border-white/10',
  outline: 'border border-brand-500/50 text-brand-500 hover:bg-brand-500/10 active:bg-brand-500/15',
  danger: 'bg-red-600 hover:bg-red-500 active:bg-red-700 text-white',
  ghost: 'hover:bg-white/10 active:bg-white/15 text-slate-200',
};

const sizes: Record<string, string> = {
  sm: 'h-8 px-3 text-xs gap-1',
  md: 'h-10 px-4 text-sm gap-1.5',
  lg: 'h-12 px-6 text-base gap-2',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  full = false,
  className,
  children,
  disabled,
  ...rest
}) => {
  return (
    <button
      className={cn(
        base,
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        full && 'w-full',
        loading && 'opacity-90',
        className,
      )}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="inline-flex items-center mr-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        </span>
      )}
      <span className="inline-flex items-center">{children}</span>
    </button>
  );
};

export default Button;
