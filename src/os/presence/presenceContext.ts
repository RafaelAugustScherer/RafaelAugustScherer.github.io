import { createContext, useContext } from 'react';
import type { SharedAction, Visitor } from './protocol';

export interface PresenceContextValue {
  others: Visitor[];
  heard: SharedAction | null;
}

export const PresenceContext = createContext<PresenceContextValue | undefined>(undefined);

export const usePresence = (): PresenceContextValue => {
  const ctx = useContext(PresenceContext);
  if (!ctx) throw new Error('usePresence must be used within PresenceProvider');
  return ctx;
};
