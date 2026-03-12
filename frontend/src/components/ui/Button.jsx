import React from 'react';

const variants = {
  primary:
    'bg-brand-gradient text-white shadow-md hover:shadow-glow hover:brightness-110 active:brightness-95',
  secondary:
    'border border-brand-500/30 text-brand-600 dark:text-brand-400 bg-brand-50/50 dark:bg-brand-950/20 hover:bg-brand-100 dark:hover:bg-brand-900/30 hover:border-brand-500/50',
  danger:
    'border border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-400 bg-red-50/50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-900/30',
  ghost:
    'text-secondary hover:text-primary hover:bg-surface-100',
};

const sizes = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-xl font-semibold tracking-tight transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:ring-offset-2 focus:ring-offset-surface-0 dark:focus:ring-offset-slate-900 ${
        variants[variant] || variants.primary
      } ${sizes[size] || sizes.md} ${
        disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
      } ${className}`}
    >
      {children}
    </button>
  );
}
