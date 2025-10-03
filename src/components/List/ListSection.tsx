import React from 'react';
import { base } from './ListSection.css';

export interface ListSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  isLastSection?: boolean;
}

/**
 * ListSection Component
 * 
 * Groups ListItem components and provides visual separation between sections.
 * Applies a border to the last ListItem unless this is the last section.
 * 
 * @example
 * ```tsx
 * <ListSection>
 *   <ListItem value="1">Item 1</ListItem>
 *   <ListItem value="2">Item 2</ListItem>
 * </ListSection>
 * ```
 */
export const ListSection = React.forwardRef<HTMLDivElement, ListSectionProps>(
  ({ children, isLastSection = false, className, ...props }, ref) => {
    
    const classNames = [
      base, 
      !isLastSection ? 'list-section-with-border' : undefined,
      className
    ].filter(Boolean).join(' ');

    return (
      <div
        ref={ref}
        role="group"
        className={classNames}
        {...props}
      >
        {children}
      </div>
    );
  }
);

ListSection.displayName = 'ListSection';