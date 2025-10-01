import React from 'react';
import { InputBase, InputBaseProps } from '../InputBase';
import { container, variants, inputWrapper, prefixSuffix } from './Input.css';

export interface InputProps extends Omit<InputBaseProps, 'variant' | 'prefix'> {
  variant?: 'default' | 'error';
  error?: boolean;
  defaultInput?: React.ReactElement;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
}

type InputComponent = React.ForwardRefExoticComponent<InputProps & React.RefAttributes<HTMLInputElement>>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    variant = 'default', 
    error = false, 
    defaultInput, 
    suffix, 
    prefix, 
    className,
    disabled,
    ...inputProps 
  }, ref) => {
    const containerVariant = disabled ? 'disabled' : (error ? 'error' : variant);
    
    const containerClassNames = [
      container,
      variants[containerVariant],
      className,
    ].filter(Boolean).join(' ');

    const inputElement = defaultInput || (
      <InputBase 
        {...inputProps}
        ref={ref}
        variant="ghost"
        disabled={disabled}
      />
    );

    // Clone the input element to ensure ref is properly passed
    const clonedInputElement = React.isValidElement(inputElement) 
      ? React.cloneElement(inputElement as React.ReactElement<any>, { 
          ...inputProps,
          ref,
          disabled,
          className: inputWrapper
        })
      : inputElement;

    return (
      <div className={containerClassNames}>
        {suffix && <div className={prefixSuffix}>{suffix}</div>}
        {clonedInputElement}
        {prefix && <div className={prefixSuffix}>{prefix}</div>}
      </div>
    );
  }
) as InputComponent;

Input.displayName = 'Input';