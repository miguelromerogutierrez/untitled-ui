import { createContext, useContext } from 'react';

export interface ListContextValue {
  onSelect?: (value: string) => void;
  selectedValue?: string;
  focusedIndex?: number;
  setFocusedIndex?: (index: number) => void;
  isLastSection?: boolean;
}

const ListContext = createContext<ListContextValue>({});

export const useListContext = () => {
  const context = useContext(ListContext);
  return context;
};

export const ListProvider = ListContext.Provider;