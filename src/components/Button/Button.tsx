import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import type { ButtonProps } from './Button.types';

/* -----------------------------------------------------------------------
   Mapeamento de variantes para classes Tailwind
   (cores customizadas: primary, secondary, destructive → escala 10-90)
   (cores Tailwind v4: neutral, etc. → escala 50-950)
   ----------------------------------------------------------------------- */

const variantStyles: Record<string, string> = {
  primary: [
    'bg-primary-50 text-white border-transparent',
    'hover:bg-primary-60',
    'active:bg-primary-70',
  ].join(' '),

  secondary: [
    'bg-secondary-50 text-white border-transparent',
    'hover:bg-secondary-60',
    'active:bg-secondary-70',
  ].join(' '),

  outline: [
    'bg-transparent text-secondary-50 border-neutral-300',
    'hover:bg-neutral-100',
    'active:bg-neutral-200',
  ].join(' '),

  ghost: [
    'bg-transparent text-secondary-50 border-transparent',
    'hover:bg-neutral-100',
    'active:bg-neutral-200',
  ].join(' '),

  link: [
    'bg-transparent text-primary-50 border-transparent underline-offset-4',
    'hover:underline hover:text-primary-60',
    'active:text-primary-70',
  ].join(' '),

  destructive: [
    'bg-destructive-50 text-white border-transparent',
    'hover:bg-destructive-60',
    'active:bg-destructive-70',
  ].join(' '),
};

/* -----------------------------------------------------------------------
   Mapeamento de tamanhos para classes Tailwind
   ----------------------------------------------------------------------- */

const sizeStyles: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-sm gap-1.5',
  md: 'px-4 py-2.5 text-base rounded-md gap-2',
  lg: 'px-6 py-3.5 text-lg rounded-lg gap-2.5',
  icon: 'size-10 rounded-md',
};

/* -----------------------------------------------------------------------
   Estilos de disabled por variante
   ----------------------------------------------------------------------- */

const disabledByVariant: Record<string, string> = {
  primary: 'disabled:bg-neutral-200 disabled:text-neutral-400 disabled:border-transparent disabled:cursor-not-allowed',
  secondary: 'disabled:bg-neutral-200 disabled:text-neutral-400 disabled:border-transparent disabled:cursor-not-allowed',
  outline: 'disabled:bg-transparent disabled:border-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed',
  ghost: 'disabled:bg-transparent disabled:text-neutral-400 disabled:cursor-not-allowed',
  link: 'disabled:text-neutral-400 disabled:no-underline disabled:cursor-not-allowed',
  destructive: 'disabled:bg-neutral-200 disabled:text-neutral-400 disabled:border-transparent disabled:cursor-not-allowed',
};

/* -----------------------------------------------------------------------
   Spinner
   ----------------------------------------------------------------------- */

function Spinner({ size }: { size: string }) {
  const dimension: Record<string, string> = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-4.5 h-4.5',
    icon: 'w-4 h-4',
  };

  return (
    <svg
      className={cn('animate-spin shrink-0', dimension[size] ?? dimension.md)}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="42"
        strokeDashoffset="12"
      />
    </svg>
  );
}

/* -----------------------------------------------------------------------
   Componente Button
   ----------------------------------------------------------------------- */

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      iconLeft,
      iconRight,
      fullWidth = false,
      className,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const isIconOnly = size === 'icon';

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          // Base
          'inline-flex items-center justify-center',
          'border-2',
          'font-semibold leading-none whitespace-nowrap select-none',
          'transition-colors duration-150 ease-in-out',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-50',

          // Variante + Tamanho
          variantStyles[variant],
          sizeStyles[size],

          // Disabled por variante
          disabledByVariant[variant],

          // Loading
          loading && 'cursor-wait',

          // Full width (não aplica em icon-only)
          fullWidth && !isIconOnly && 'w-full',

          // Classes externas
          className,
        )}
        {...rest}
      >
        {loading ? (
          <Spinner size={size} />
        ) : isIconOnly ? (
          <span className="inline-flex items-center justify-center shrink-0" aria-hidden="true">
            {iconLeft ?? children}
          </span>
        ) : (
          <>
            {iconLeft && (
              <span className="inline-flex items-center shrink-0" aria-hidden="true">
                {iconLeft}
              </span>
            )}

            <span>{children}</span>

            {iconRight && (
              <span className="inline-flex items-center shrink-0" aria-hidden="true">
                {iconRight}
              </span>
            )}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
