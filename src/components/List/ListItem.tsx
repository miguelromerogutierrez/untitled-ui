import React, { useCallback } from 'react';
import { useListContext } from './ListContext';
import { base } from './ListItem.css';

export interface ListItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  value: string;
  children: React.ReactNode;
  disabled?: boolean;
}

/**
 * ListItem Component
 * 
 * An individual selectable item within a List component. Handles
 * click and keyboard interactions and follows accessibility guidelines.
 * 
 * @example
 * ```tsx
 * <ListItem value="item-1" disabled={false}>
 *   Item Content
 * </ListItem>
 * ```
 */
export const ListItem = React.forwardRef<HTMLButtonElement, ListItemProps>(
  ({ value, children, disabled = false, className, onClick, ...props }, ref) => {
    const { onSelect } = useListContext();

    const handleClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      
      onClick?.(event);
      onSelect?.(value);
    }, [disabled, onClick, onSelect, value]);

    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (disabled) return;

      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault();
          onSelect?.(value);
          break;
      }
    }, [disabled, onSelect, value]);

    const classNames = [base, className].filter(Boolean).join(' ');

    return (
      <li role="none">
        <button
          ref={ref}
          role="listitem"
          tabIndex={0}
          disabled={disabled}
          aria-disabled={disabled}
          className={classNames}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          {...props}
        >
          {children}
        </button>
      </li>
    );
  }
);

ListItem.displayName = 'ListItem';