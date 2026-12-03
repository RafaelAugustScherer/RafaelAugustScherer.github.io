import { createContext, useContext } from 'react';

export type NarratorMode = 'off' | 'on' | 'muffled';

export type LineId = 'intro' | 'about' | 'project' | 'terminal' | 'muffled' | 'unmuffled';

export interface SpokenLine {
  id: LineId;
  lang: string;
  progress: number;
}

export interface NarratorContextValue {
  mode: NarratorMode;
  spoken: SpokenLine | null;
  toggle: () => void;
  sayOnce: (id: LineId) => void;
  silence: () => void;
}

export const NarratorContext = createContext<NarratorContextValue | undefined>(undefined);

export const useNarrator = (): NarratorContextValue => {
  const ctx = useContext(NarratorContext);
  if (!ctx) throw new Error('useNarrator must be used within NarratorProvider');
  return ctx;
};
