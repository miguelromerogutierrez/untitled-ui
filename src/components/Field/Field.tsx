import React, { createContext, useContext } from 'react';
import { fieldContainer, label, messageDefault, messageError } from './Field.css';

export type FieldState = 'default' | 'error';

export interface FieldContextValue {
  state: FieldState;
}

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  state?: FieldState;
}

export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export interface FieldMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

// Create context for Field state
const FieldContext = createContext<FieldContextValue | null>(null);

// Hook to access Field context
const useFieldContext = () => {
  const context = useContext(FieldContext);
  if (!context) {
    throw new Error('Field sub-components must be used within a Field component');
  }
  return context;
};

// Field Label component
const FieldLabel = React.forwardRef<HTMLLabelElement, FieldLabelProps>(
  ({ className, ...props }, ref) => {
    const classNames = [label, className].filter(Boolean).join(' ');

    return <label ref={ref} className={classNames} {...props} />;
  }
);

FieldLabel.displayName = 'Field.Label';

// Field Message component
const FieldMessage = React.forwardRef<HTMLDivElement, FieldMessageProps>(
  ({ className, children, ...props }, ref) => {
    const { state } = useFieldContext();
    const messageClass = state === 'error' ? messageError : messageDefault;
    const classNames = [messageClass, className].filter(Boolean).join(' ');

    return (
      <div ref={ref} className={classNames} {...props}>
        {children}
      </div>
    );
  }
);

FieldMessage.displayName = 'Field.Message';

// Main Field component
const FieldComponent = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ state = 'default', className, children, ...props }, ref) => {
    const classNames = [fieldContainer, className].filter(Boolean).join(' ');

    const contextValue: FieldContextValue = {
      state,
    };

    return (
      <FieldContext.Provider value={contextValue}>
        <div ref={ref} className={classNames} {...props}>
          {children}
        </div>
      </FieldContext.Provider>
    );
  }
);

FieldComponent.displayName = 'Field';

// Type the compound component
type FieldCompoundComponent = typeof FieldComponent & {
  Label: typeof FieldLabel;
  Message: typeof FieldMessage;
};

// Attach sub-components to Field
const Field = FieldComponent as FieldCompoundComponent;
Field.Label = FieldLabel;
Field.Message = FieldMessage;

export { Field };
export default Field;