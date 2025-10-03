import React, { useContext } from 'react';
import { 
  checkboxButtonContainer, 
  checkboxButtonBase, 
  checkboxButtonVariants, 
  checkboxButtonIcon, 
  checkboxButtonText,
  indeterminateIcon
} from './CheckboxButton.css';
import CheckMark from '../../icons/CheckMark';
import { FieldContext } from '../Field/FieldContext';
import { CheckboxContext } from '../CheckboxGroup/CheckboxContext';

// Safe context hooks that handle when context is not available
const useFieldContextSafe = () => {
  try {
    return useContext(FieldContext);
  } catch {
    return null;
  }
};

const useCheckboxContextSafe = () => {
  try {
    return useContext(CheckboxContext);
  } catch {
    return null;
  }
};

export interface CheckboxButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  value: string;
  text?: string;
  defaultIcon?: React.ComponentType<any>;
  indeterminate?: boolean;
}

export const CheckboxButton = React.forwardRef<HTMLInputElement, CheckboxButtonProps>(
  ({ 
    value, 
    text, 
    defaultIcon: IconComponent = CheckMark, 
    className, 
    disabled, 
    indeterminate = false,
    ...props 
  }, ref) => {
    const fieldContext = useFieldContextSafe();
    const checkboxContext = useCheckboxContextSafe();
    
    const isDisabled = disabled || checkboxContext?.disabled;
    const isChecked = checkboxContext ? checkboxContext.isChecked(value) : false;
    const hasError = fieldContext?.state === 'error';
    
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      
      if (checkboxContext?.onChange) {
        checkboxContext.onChange(value);
      }
      
      if (props.onChange) {
        props.onChange(event);
      }
    };
    
    const getVariant = () => {
      if (isDisabled) return 'disabled';
      if (hasError) return 'error';
      if (indeterminate) return 'indeterminate';
      if (isChecked) return 'checked';
      return 'default';
    };
    
    const containerClassNames = [
      checkboxButtonContainer,
      className,
    ].filter(Boolean).join(' ');
    
    const checkboxClassNames = [
      checkboxButtonBase,
      checkboxButtonVariants[getVariant()],
    ].filter(Boolean).join(' ');
    
    return (
      <label 
        className={containerClassNames}
        data-disabled={isDisabled}
        data-checked={isChecked}
        data-indeterminate={indeterminate}
      >
        <input
          ref={ref}
          type="checkbox"
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          name={checkboxContext?.name}
          required={checkboxContext?.required}
          style={{ display: 'none' }}
          {...props}
        />
        <div className={checkboxClassNames}>
          <div className={checkboxButtonIcon}>
            {indeterminate ? (
              <div className={indeterminateIcon} />
            ) : (
              <IconComponent />
            )}
          </div>
        </div>
        {text && (
          <span className={checkboxButtonText}>
            {text}
          </span>
        )}
      </label>
    );
  }
);

CheckboxButton.displayName = 'CheckboxButton';