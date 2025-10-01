import React from 'react';
import { base, clickable, icon, colorVariants, sizeVariants } from './Badge.css';

export type BadgeColor = keyof typeof colorVariants;
export type BadgeSize = keyof typeof sizeVariants;

export interface BadgeProps {
  /** The color variant of the badge */
  color?: BadgeColor;
  /** The size variant of the badge */
  size?: BadgeSize;
  /** Text content of the badge */
  children?: React.ReactNode;
  /** Click handler - makes badge clickable */
  onClick?: () => void;
  /** Additional CSS class */
  className?: string;
  /** Role for accessibility */
  role?: string;
  /** ARIA label for accessibility */
  'aria-label'?: string;
}

/**
 * Badge Component
 * 
 * A flexible badge component that can display text, icons, or both.
 * Supports all theme colors, sizes, and optional click actions.
 * 
 * @example
 * ```tsx
 * // Text only
 * <Badge color="primary">Badge</Badge>
 * 
 * // Different sizes
 * <Badge size="sm" color="primary">Small</Badge>
 * <Badge size="md" color="primary">Medium</Badge>
 * <Badge size="lg" color="primary">Large</Badge>
 * 
 * // With icon
 * <Badge color="success"><Badge.Icon><CheckIcon /></Badge.Icon>Success</Badge>
 * 
 * // Icon only
 * <Badge color="warning"><Badge.Icon><WarningIcon /></Badge.Icon></Badge>
 * 
 * // Clickable
 * <Badge color="error" onClick={() => alert('clicked')}>Clickable</Badge>
 * ```
 */
const BadgeRoot = React.forwardRef<HTMLElement, BadgeProps>(
  ({ 
    color = 'gray',
    size = 'md',
    children, 
    onClick,
    className,
    role,
    'aria-label': ariaLabel,
    ...props 
  }, ref) => {
    const isClickable = Boolean(onClick);
    
    // Determine the appropriate element type
    const Component = isClickable ? 'button' : 'span';
    
    // Build class names
    const classNames = [
      base,
      sizeVariants[size],
      colorVariants[color],
      isClickable && clickable,
      className,
    ].filter(Boolean).join(' ');
    
    
    // Accessibility props
    const accessibilityProps = {
      role: isClickable ? 'button' : role,
      'aria-label': ariaLabel,
      tabIndex: isClickable ? 0 : undefined,
      onKeyDown: isClickable ? (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      } : undefined,
    };
    
    return (
      <Component
        ref={ref as any}
        className={classNames}
        onClick={onClick}
        {...accessibilityProps}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

export const IconWrapper: React.FC<{ children: React.ReactNode }> = ({ children, ...props }) => (
  <span className={icon} {...props}>
    {children}
  </span>
);

BadgeRoot.displayName = 'Badge';
IconWrapper.displayName = 'Badge.Icon';

export const Badge = Object.assign(BadgeRoot, {
  Icon: IconWrapper,
});