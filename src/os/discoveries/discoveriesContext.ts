import { createContext, useContext } from 'react';

export const DISCOVERIES = [
  'narrator',
  'muffle',
  'neofetch',
  'sketch',
  'file',
  'signIn',
  'music',
  'nested',
  'language',
  'comeback',
  'gitLog',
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

export type DiscoveryId = (typeof DISCOVERIES)[number];

export interface DiscoveriesContextValue {
  found: DiscoveryId[];
  discover: (id: DiscoveryId) => void;
}

export const DiscoveriesContext = createContext<DiscoveriesContextValue | undefined>(undefined);

export const useDiscoveries = (): DiscoveriesContextValue => {
  const ctx = useContext(DiscoveriesContext);
  if (!ctx) throw new Error('useDiscoveries must be used within DiscoveriesProvider');
  return ctx;
};
