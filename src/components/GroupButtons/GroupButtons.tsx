import React from 'react';
import { container, button } from './GroupButtons.css';

export interface GroupButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const GroupButtonsRoot = React.forwardRef<HTMLDivElement, GroupButtonsProps>(
  ({ children, className, ...props }, ref) => {
    const classNames = [container, className].filter(Boolean).join(' ');

    return (
      <div ref={ref} role="tablist" className={classNames} {...props}>
        {children}
      </div>
    );
  }
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, ...props }, ref) => {
    const classNames = [button, className].filter(Boolean).join(' ');

    return (
      <button ref={ref} className={classNames} {...props}>
        {children}
      </button>
    );
  }
);

GroupButtonsRoot.displayName = 'GroupButtons';
Button.displayName = 'GroupButtons.Button';

export const GroupButtons = Object.assign(GroupButtonsRoot, {
  Button,
});