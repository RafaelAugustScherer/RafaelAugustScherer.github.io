import { createContext, useContext } from 'react';

export type RoomView = 'screen' | 'room' | 'returning';

export interface RoomContextValue {
  view: RoomView;
  hud: HTMLElement | null;
  stepAway: () => void;
  sitDown: () => void;
}

export const RoomContext = createContext<RoomContextValue | undefined>(undefined);

export const useRoom = (): RoomContextValue => {
  const ctx = useContext(RoomContext);
  if (!ctx) throw new Error('useRoom must be used within RoomStage');
  return ctx;
};
