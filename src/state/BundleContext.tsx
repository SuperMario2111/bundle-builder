import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { catalog } from '../data/catalog';
import type { BundleState } from '../types';
import { reducer, type Action } from './bundle';
import { loadState } from './storage';

const BundleContext = createContext<{ state: BundleState; dispatch: Dispatch<Action> } | null>(null);

export function BundleProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, catalog, loadState);
  return <BundleContext.Provider value={{ state, dispatch }}>{children}</BundleContext.Provider>;
}

export function useBundle() {
  const context = useContext(BundleContext);
  if (!context) throw new Error('useBundle must be used inside BundleProvider');
  return context;
}
