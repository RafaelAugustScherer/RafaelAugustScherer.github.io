import { createContext, useContext } from 'react';
import type { SharedAction, Visitor } from './protocol';

export interface PresenceContextValue {
  others: Visitor[];
  heard: SharedAction | null;
}

export interface Cursor {
  x: number;
  y: number;
  at: number;
}

export interface CursorsContextValue {
  cursors: Record<string, Cursor>;
  moveCursor: (x: number, y: number) => void;
}

export const CursorsContext = createContext<CursorsContextValue | undefined>(undefined);

export const useCursors = (): CursorsContextValue => {
  const ctx = useContext(CursorsContext);
  if (!ctx) throw new Error('useCursors must be used within PresenceProvider');
  return ctx;
};

export const PresenceContext = createContext<PresenceContextValue | undefined>(undefined);

export const usePresence = (): PresenceContextValue => {
  const ctx = useContext(PresenceContext);
  if (!ctx) throw new Error('usePresence must be used within PresenceProvider');
  return ctx;
};
