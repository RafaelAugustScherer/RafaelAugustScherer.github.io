import { createContext, useContext } from 'react';
import type { Shape, SharedAction, Visitor } from './protocol';

export interface Cursor {
  x: number;
  y: number;
  at: number;
}

export interface PresenceContextValue {
  others: Visitor[];
  heard: SharedAction | null;
  tremors: number;
  sketches: Record<string, Shape[]>;
}

export interface LobbyActions {
  moveCursor: (x: number, y: number) => void;
  shareSketch: (shapes: Shape[]) => void;
}

export const PresenceContext = createContext<PresenceContextValue | undefined>(undefined);
export const CursorsContext = createContext<Record<string, Cursor> | undefined>(undefined);
export const LobbyActionsContext = createContext<LobbyActions | undefined>(undefined);

export const usePresence = (): PresenceContextValue => {
  const ctx = useContext(PresenceContext);
  if (!ctx) throw new Error('usePresence must be used within PresenceProvider');
  return ctx;
};

export const useCursors = (): Record<string, Cursor> => {
  const ctx = useContext(CursorsContext);
  if (!ctx) throw new Error('useCursors must be used within PresenceProvider');
  return ctx;
};

export const useLobbyActions = (): LobbyActions => {
  const ctx = useContext(LobbyActionsContext);
  if (!ctx) throw new Error('useLobbyActions must be used within PresenceProvider');
  return ctx;
};
