'use client';

import React, { useState } from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'icon' | 'gradient';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  withRipple?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      withRipple = true,
      className = '',
      disabled,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (withRipple && !disabled && !isLoading) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();

        setRipples((prev) => [...prev, { x, y, id }]);

        setTimeout(() => {
          setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
        }, 600);
      }

      if (onClick) {
        onClick(e);
      }
    };

    const baseStyles =
      'relative inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden active:scale-95';

    const variantStyles = {
      primary:
        'bg-golden-accent text-white hover:bg-opacity-90 hover:shadow-xl hover:-translate-y-1 focus:ring-golden-accent shadow-lg hover:shadow-golden-accent/50',
      secondary:
        'border-2 border-golden-accent text-golden-accent bg-transparent hover:bg-golden-accent hover:text-white focus:ring-golden-accent hover:border-transparent',
      tertiary:
        'bg-coral-pink text-white hover:bg-opacity-90 hover:shadow-lg hover:-translate-y-0.5 focus:ring-coral-pink hover:shadow-coral-pink/50',
      icon: 'bg-transparent text-chocolate-brown hover:bg-warm-beige hover:scale-110 rounded-full focus:ring-golden-accent',
      gradient:
        'bg-gradient-to-r from-golden-accent via-coral-pink to-golden-accent bg-size-200 hover:bg-pos-100 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 focus:ring-golden-accent animate-gradient',
    };

    const sizeStyles = {
      sm: variant === 'icon' ? 'p-1.5' : 'px-4 py-1.5 text-sm rounded-lg',
      md: variant === 'icon' ? 'p-2' : 'px-6 py-2.5 text-base rounded-lg',
      lg: variant === 'icon' ? 'p-3' : 'px-8 py-3.5 text-lg rounded-xl',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        onClick={handleClick}
        {...props}
      >
        {/* Ripple Effect */}
        {withRipple && ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute bg-white/30 rounded-full pointer-events-none animate-ping"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 10,
              height: 10,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}

        {/* Loading Spinner */}
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span className="sr-only">Loading...</span>
          </>
        ) : null}
        
        {/* Button Content */}
        <span className="relative z-10">{children}</span>

        {/* Shine Effect */}
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      </button>
    );
  }
);

Button.displayName = 'Button';
