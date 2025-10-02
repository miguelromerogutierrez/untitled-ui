import { createContext, useContext } from "react";

export type FieldState = 'default' | 'error';

export interface FieldContextValue {
  state: FieldState;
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

// Export context for use by other components like Select
export { FieldContext, useFieldContext };