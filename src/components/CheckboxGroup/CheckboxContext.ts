import { createContext, useContext } from 'react';

export interface CheckboxContextValue {
  value: string[];
  isChecked: (value: string) => boolean;
  onChange: (value: string) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
}

export const CheckboxContext = createContext<CheckboxContextValue | null>(null);

export const useCheckboxContext = () => {
  return useContext(CheckboxContext);
};