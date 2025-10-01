import React from 'react';
import { base, variants } from './InputBase.css';

export interface InputBaseProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'error' | 'ghost';
  error?: boolean;
}

export const InputBase = React.forwardRef<HTMLInputElement, InputBaseProps>(
  ({ variant = 'default', error = false, className, ...props }, ref) => {
    // Ghost variant doesn't handle styled states, so use 'ghost' directly
    // For other variants, apply error state if error prop is true
    const inputVariant = variant === 'ghost' ? 'ghost' : (error ? 'error' : variant);
    
    const classNames = [
      base,
      variants[inputVariant],
      className,
    ].filter(Boolean).join(' ');

    return (
      <input
        ref={ref}
        className={classNames}
        {...props}
      />
    );
  }
);

InputBase.displayName = 'InputBase';