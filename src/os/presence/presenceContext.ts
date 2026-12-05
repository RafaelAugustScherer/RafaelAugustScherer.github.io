import { createContext, useContext } from 'react';
import type { Shape, SharedAction, Visitor } from './protocol';

export interface PresenceContextValue {
  others: Visitor[];
  heard: SharedAction | null;
}

export interface Cursor {
  x: number;
  y: number;
  at: number;
}

export interface LiveContextValue {
  cursors: Record<string, Cursor>;
  sketches: Record<string, Shape[]>;
  moveCursor: (x: number, y: number) => void;
  shareSketch: (shapes: Shape[]) => void;
}

export const LiveContext = createContext<LiveContextValue | undefined>(undefined);

export const useLive = (): LiveContextValue => {
  const ctx = useContext(LiveContext);
  if (!ctx) throw new Error('useLive must be used within PresenceProvider');
  return ctx;
};

export const PresenceContext = createContext<PresenceContextValue | undefined>(undefined);

export const usePresence = (): PresenceContextValue => {
  const ctx = useContext(PresenceContext);
  if (!ctx) throw new Error('usePresence must be used within PresenceProvider');
  return ctx;
};
