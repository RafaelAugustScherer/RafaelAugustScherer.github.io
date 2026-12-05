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
  'detonation',
  'deck',
  'bike',
  'window',
  'wasteland',
  'tower',
  'bios',
  'dos',
  'classic',
  'pastRoom',
  'books',
  'firstProject',
  'server',
  'towers',
  'notes',
  'boxes',
  'textbooks',
  'laptop',
] as const;

export const RETURNING_LINES = ['returning', 'returning2', 'returning3'] as const;
export const UNMUFFLED_LINES = ['unmuffled', 'unmuffled2', 'unmuffled3'] as const;
export const COMPANY_LINES = [
  'company',
  'othersWipe',
  'othersSketch',
  'othersBottom',
  'othersBios',
  'othersRoom',
  'othersDetonation',
] as const;

export type LineId =
  | 'intro'
  | 'about'
  | 'project'
  | 'terminal'
  | 'muffled'
  | (typeof RETURNING_LINES)[number]
  | (typeof UNMUFFLED_LINES)[number]
  | (typeof COMPANY_LINES)[number]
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
  repeat: () => void;
  sayOnce: (id: LineId) => void;
  silence: () => void;
}

export const NarratorContext = createContext<NarratorContextValue | undefined>(undefined);

export const useNarrator = (): NarratorContextValue => {
  const ctx = useContext(NarratorContext);
  if (!ctx) throw new Error('useNarrator must be used within NarratorProvider');
  return ctx;
};
