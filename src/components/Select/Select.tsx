import React from 'react';
import { container, variants, selectWrapper, iconWrapper, icon, iconDisabled } from './Select.css';
import ChevronDown from '@/icons/ChevronDown';

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'variant'> {
  variant?: 'default' | 'error';
  error?: boolean;
  placeholder?: string;
}

type SelectComponent = React.ForwardRefExoticComponent<SelectProps & React.RefAttributes<HTMLSelectElement>>;

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ 
    variant = 'default', 
    error = false, 
    placeholder,
    className,
    disabled,
    children,
    ...selectProps 
  }, ref) => {
    const containerVariant = disabled ? 'disabled' : (error ? 'error' : variant);
    
    const containerClassNames = [
      container,
      variants[containerVariant],
      className,
    ].filter(Boolean).join(' ');

    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      selectProps.onChange?.(event);
    };

    const iconClasses = [
      icon, 
      disabled ? iconDisabled : '', 
    ].filter(Boolean).join(' ');
    
    return (
      <div className={containerClassNames}>
        <select
          {...selectProps}
          ref={ref}
          className={selectWrapper}
          disabled={disabled}
          onChange={handleChange}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {children}
        </select>
        <div className={iconWrapper}>
          <ChevronDown className={iconClasses} />
        </div>
      </div>
    );
  }
) as SelectComponent;

Select.displayName = 'Select';