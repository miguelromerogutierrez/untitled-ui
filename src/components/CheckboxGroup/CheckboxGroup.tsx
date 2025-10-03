import React, { useState, useCallback, useRef } from 'react';
import { checkboxGroupContainer, checkboxGroupBase } from './CheckboxGroup.css';
import { CheckboxContext, CheckboxContextValue } from './CheckboxContext';

export interface CheckboxGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string[];
  defaultValue?: string[];
  onChange?: (value:string[]) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  ({ 
    value, 
    defaultValue, 
    onChange, 
    name, 
    disabled = false, 
    required = false, 
    className, 
    children, 
    onKeyDown,
    ...props 
  }, ref) => {
    const [internalValue, setInternalValue] = useState<string[]>(() => {
      if (defaultValue !== undefined) {
        return defaultValue;
      }
      return [];
    });
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Use controlled value if provided, otherwise use internal state
    const currentValue = value !== undefined ? value : internalValue;
    
    const isChecked = useCallback((checkValue: string): boolean => {
      return currentValue.includes(checkValue);
    }, [currentValue]);
    
    const handleChange = useCallback((toggleValue: string) => {
      if (disabled) return;
      
      let newValue: string[];
      
      const currentArray = Array.isArray(currentValue) ? currentValue : [];
      if (currentArray.includes(toggleValue)) {
        newValue = currentArray.filter(v => v !== toggleValue);
      } else {
        newValue = [...currentArray, toggleValue];
      }
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      
      if (onChange) {
        onChange(newValue);
      }
    }, [value, onChange, disabled, currentValue]);
    
    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      
      const checkboxInputs = containerRef.current?.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
      if (!checkboxInputs || checkboxInputs.length === 0) return;
      
      const focusedElement = document.activeElement;
      const currentIndex = Array.from(checkboxInputs).findIndex(input => 
        input === focusedElement || input.parentElement?.contains(focusedElement)
      );
      
      let nextIndex = currentIndex;
      
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault();
          nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % checkboxInputs.length;
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault();
          nextIndex = currentIndex === -1 ? checkboxInputs.length - 1 : (currentIndex - 1 + checkboxInputs.length) % checkboxInputs.length;
          break;
        case ' ':
        case 'Enter':
          event.preventDefault();
          if (currentIndex !== -1) {
            const targetInput = checkboxInputs[currentIndex];
            handleChange(targetInput.value);
          }
          break;
        default:
          if (onKeyDown) {
            onKeyDown(event);
          }
          return;
      }
      
      if (nextIndex !== currentIndex && nextIndex >= 0 && nextIndex < checkboxInputs.length) {
        const nextInput = checkboxInputs[nextIndex];
        const nextLabel = nextInput.parentElement;
        if (nextLabel) {
          nextLabel.focus();
        }
      }
      
      if (onKeyDown) {
        onKeyDown(event);
      }
    }, [disabled, handleChange, onKeyDown]);
    
    const contextValue: CheckboxContextValue = {
      value: currentValue,
      isChecked,
      onChange: handleChange,
      name,
      disabled,
      required,
    };
    
    const classNames = [
      checkboxGroupContainer,
      checkboxGroupBase,
      className,
    ].filter(Boolean).join(' ');
    
    // Create data attributes for active values
    const dataAttributes: Record<string, any> = {};
      dataAttributes['data-active-values'] = currentValue.join(',');

    return (
      <CheckboxContext.Provider value={contextValue}>
        <div
          ref={(node) => {
            containerRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          role="group"
          className={classNames}
          onKeyDown={handleKeyDown}
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled}
          aria-required={required}
          {...dataAttributes}
          {...props}
        >
          {children}
        </div>
      </CheckboxContext.Provider>
    );
  }
);

CheckboxGroup.displayName = 'CheckboxGroup';