import React, { useState, useCallback, useRef } from 'react';
import { radioGroupContainer, radioGroupBase } from './RadioGroup.css';
import { RadioContext, RadioContextValue } from './RadioContext';

export interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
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
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Use controlled value if provided, otherwise use internal state
    const currentValue = value !== undefined ? value : internalValue;
    
    const handleChange = useCallback((newValue: string) => {
      if (disabled) return;
      
      if (value === undefined) {
        setInternalValue(newValue);
      }
      
      if (onChange) {
        onChange(newValue);
      }
    }, [value, onChange, disabled]);
    
    const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      
      const radioInputs = containerRef.current?.querySelectorAll('input[type="radio"]');
      if (!radioInputs || radioInputs.length === 0) return;
      
      const focusedElement = document.activeElement;
      const currentIndex = Array.from(radioInputs).findIndex((input: Element) => 
        input === focusedElement || input.parentElement?.contains(focusedElement)
      );
      
      let nextIndex = currentIndex;
      
      switch (event.key) {
        case 'ArrowDown':
        case 'ArrowRight':
          event.preventDefault();
          nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % radioInputs.length;
          break;
        case 'ArrowUp':
        case 'ArrowLeft':
          event.preventDefault();
          nextIndex = currentIndex === -1 ? radioInputs.length - 1 : (currentIndex - 1 + radioInputs.length) % radioInputs.length;
          break;
        case ' ':
        case 'Enter':
          event.preventDefault();
          if (currentIndex !== -1) {
            const targetInput = radioInputs[currentIndex] as HTMLInputElement;
            handleChange(targetInput.value);
          }
          break;
        default:
          if (onKeyDown) {
            onKeyDown(event);
          }
          return;
      }
      
      if (nextIndex !== currentIndex && nextIndex >= 0 && nextIndex < radioInputs.length) {
        const nextInput = radioInputs[nextIndex] as HTMLInputElement;
        const nextLabel = nextInput.parentElement;
        if (nextLabel) {
          nextLabel.focus();
          handleChange(nextInput.value);
        }
      }
      
      if (onKeyDown) {
        onKeyDown(event);
      }
    }, [disabled, handleChange, onKeyDown]);
    
    const contextValue: RadioContextValue = {
      value: currentValue,
      onChange: handleChange,
      name,
      disabled,
      required,
    };
    
    const classNames = [
      radioGroupContainer,
      radioGroupBase,
      className,
    ].filter(Boolean).join(' ');
    
    return (
      <RadioContext.Provider value={contextValue}>
        <div
          ref={(node) => {
            containerRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          role="radiogroup"
          className={classNames}
          onKeyDown={handleKeyDown}
          tabIndex={disabled ? -1 : 0}
          aria-disabled={disabled}
          aria-required={required}
          data-active-value={currentValue}
          {...props}
        >
          {children}
        </div>
      </RadioContext.Provider>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';