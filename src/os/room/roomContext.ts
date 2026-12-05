import { createContext, useContext } from 'react';

export interface RoomContextValue {
  stepAway: (year: number) => void;
  detonate: () => void;
  fallout: boolean;
  clearFallout: () => void;
}

export const RoomContext = createContext<RoomContextValue | undefined>(undefined);

export const useRoom = (): RoomContextValue => {
  const ctx = useContext(RoomContext);
  if (!ctx) throw new Error('useRoom must be used within RoomStage');
  return ctx;
};
