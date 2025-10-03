import React, { useContext } from 'react';
import { radioButtonContainer, radioButtonBase, radioButtonVariants, radioButtonIcon, radioButtonText } from './RadioButton.css';
import RadioCheck from '../../icons/RadioCheck';
import { FieldContext } from '../Field/FieldContext';
import { RadioContext } from '../RadioGroup/RadioContext';

// Safe context hooks that handle when context is not available
const useFieldContextSafe = () => {
  try {
    return useContext(FieldContext);
  } catch {
    return null;
  }
};

const useRadioContextSafe = () => {
  try {
    return useContext(RadioContext);
  } catch {
    return null;
  }
};

export interface RadioButtonProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  value: string;
  text?: string;
  defaultIcon?: React.ComponentType<any>;
}

export const RadioButton = React.forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ value, text, defaultIcon: IconComponent = RadioCheck, className, disabled, ...props }, ref) => {
    const fieldContext = useFieldContextSafe();
    const radioContext = useRadioContextSafe();
    
    const isDisabled = disabled || radioContext?.disabled;
    const isChecked = radioContext ? radioContext.value === value : false;
    const hasError = fieldContext?.state === 'error';
    
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      
      if (radioContext?.onChange) {
        radioContext.onChange(value);
      }
      
      if (props.onChange) {
        props.onChange(event);
      }
    };
    
    const getVariant = () => {
      if (isDisabled) return 'disabled';
      if (hasError) return 'error';
      if (isChecked) return 'checked';
      return 'default';
    };
    
    const containerClassNames = [
      radioButtonContainer,
      className,
    ].filter(Boolean).join(' ');
    
    const radioClassNames = [
      radioButtonBase,
      radioButtonVariants[getVariant()],
    ].filter(Boolean).join(' ');
    
    return (
      <label 
        className={containerClassNames}
        data-disabled={isDisabled}
        data-checked={isChecked}
      >
        <input
          ref={ref}
          type="radio"
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          name={radioContext?.name}
          required={radioContext?.required}
          style={{ display: 'none' }}
          {...props}
        />
        <div className={radioClassNames}>
          <div className={radioButtonIcon}>
            <IconComponent />
          </div>
        </div>
        {text && (
          <span className={radioButtonText}>
            {text}
          </span>
        )}
      </label>
    );
  }
);

RadioButton.displayName = 'RadioButton';