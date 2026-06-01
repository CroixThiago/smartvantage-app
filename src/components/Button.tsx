import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isFullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isFullWidth = true,
  isLoading = false,
  leftIcon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  // Base classes para acessibilidade e fonte
  const baseClasses =
    'inline-flex items-center justify-center font-body font-bold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-feedback-success focus-visible:ring-offset-2 aria-disabled:opacity-50 aria-disabled:cursor-not-allowed';

  // Variantes
  const variantClasses = {
    primary: 'bg-brand-primary text-surface-base hover:bg-brand-hover uppercase',
    ghost: 'bg-transparent text-brand-primary hover:bg-surface-sunken',
    danger: 'bg-feedback-danger text-surface-base hover:opacity-90 uppercase',
  };

  // Tamanhos (calculados com base no spacing grid do DDSM)
  const sizeClasses = {
    sm: 'h-8 px-sm text-sm',
    md: 'h-btn px-md text-base', // h-btn = 44px touch target (WCAG)
    lg: 'h-14 px-lg text-lg',
  };

  const widthClass = isFullWidth ? 'w-full' : '';
  const isDisabled = disabled || isLoading;

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="animate-spin mr-sm h-5 w-5" />
      ) : (
        leftIcon && <span className="mr-sm">{leftIcon}</span>
      )}
      {children}
    </button>
  );
};
