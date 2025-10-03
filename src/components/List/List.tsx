import React, { useState, useRef, useCallback } from 'react';
import { ListProvider } from './ListContext';
import { base } from './List.css';

export interface ListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'onSelect'> {
  onSelect?: (value: string) => void;
  children: React.ReactNode;
}

/**
 * List Component
 * 
 * A container component that manages selection and keyboard navigation
 * for ListItem components. Provides accessibility features and proper
 * ARIA roles for list interactions.
 * 
 * @example
 * ```tsx
 * <List onSelect={(value) => console.log('Selected:', value)}>
 *   <ListItem value="item-1">Item 1</ListItem>
 *   <ListItem value="item-2">Item 2</ListItem>
 * </List>
 * ```
 */
export const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ onSelect, children, className, ...props }, ref) => {
    const [focusedIndex, setFocusedIndex] = useState<number>(-1);
    const listRef = useRef<HTMLUListElement>(null);
    const combinedRef = useCallback((node: HTMLUListElement | null) => {
      listRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }, [ref]);

    // Get all focusable items within the list
    const getFocusableItems = useCallback(() => {
      if (!listRef.current) return [];
      return Array.from(listRef.current.querySelectorAll('[role="listitem"]:not([disabled])'));
    }, []);

    // Handle keyboard navigation
    const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
      const items = getFocusableItems();
      if (items.length === 0) return;

      // Find current focused item index
      const currentFocusedElement = document.activeElement;
      const currentIndex = items.findIndex(item => item === currentFocusedElement);

      switch (event.key) {
        case 'ArrowDown': {
          event.preventDefault();
          const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
          (items[nextIndex] as HTMLElement).focus();
          setFocusedIndex(nextIndex);
          break;
        }
          
        case 'ArrowUp': {
          event.preventDefault();
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
          (items[prevIndex] as HTMLElement).focus();
          setFocusedIndex(prevIndex);
          break;
        }
          
        case 'Home':
          event.preventDefault();
          setFocusedIndex(0);
          (items[0] as HTMLElement).focus();
          break;
          
        case 'End': {
          event.preventDefault();
          const lastIndex = items.length - 1;
          setFocusedIndex(lastIndex);
          (items[lastIndex] as HTMLElement).focus();
          break;
        }
      }
    }, [getFocusableItems]);

    // Determine if each section is the last section
    const childrenArray = React.Children.toArray(children);
    const enhancedChildren = React.Children.map(children, (child, index) => {
      if (React.isValidElement(child) && child.type && 
          (child.type as any).displayName === 'ListSection') {
        const isLastSection = index === childrenArray.length - 1;
        return React.cloneElement(child, { isLastSection } as any);
      }
      return child;
    });

    const classNames = [base, className].filter(Boolean).join(' ');

    return (
      <ListProvider value={{ onSelect, focusedIndex, setFocusedIndex }}>
        <ul
          ref={combinedRef}
          role="list"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          className={classNames}
          {...props}
        >
          {enhancedChildren}
        </ul>
      </ListProvider>
    );
  }
);

List.displayName = 'List';