import { createContext, useContext } from 'react';

export interface RadioContextValue {
  value?: string;
  onChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

export const RadioContext = createContext<RadioContextValue | null>(null);

export const useRadioContext = () => {
  return useContext(RadioContext);
};