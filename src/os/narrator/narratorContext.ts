import { createContext, useContext } from 'react';

export type NarratorMode = 'off' | 'on' | 'muffled';

export const REACTION_LINES = [
  'nested',
  'sketch',
  'file',
  'signIn',
  'wipe',
  'bottom',
  'room',
  'pipBoy',
  'deck',
  'bike',
  'window',
  'tower',
  'bios',
  'dos',
  'noOs',
] as const;

export type LineId =
  | 'intro'
  | 'returning'
  | 'about'
  | 'project'
  | 'terminal'
  | 'muffled'
  | 'unmuffled'
  | (typeof REACTION_LINES)[number];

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
