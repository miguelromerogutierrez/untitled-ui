import React from 'react';
import { base, variants, sizes } from './Button.css';

/**
 * Extended props for button html element
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

/**
 * Button Component
 * 
 * This button component uses custom theme variables for styling.
 * 
 * The component requires a theme class to be applied to a parent element
 * (usually the document root or app container) for theme variables to be available.
 * 
 * @example
 * ```tsx
 * import { defaultTheme } from '@/theme/vanilla-extract/themes.css';
 * 
 * // Apply theme to root
 * <div className={defaultTheme}>
 *   <Button variant="primary" size="md">
 *     Themed Button
 *   </Button>
 * </div>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const classNames = [
      base,
      variants[variant],
      sizes[size],
      className,
    ].filter(Boolean).join(' ');

    return (
      <button ref={ref} className={classNames} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';