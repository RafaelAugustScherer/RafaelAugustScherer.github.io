import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DISCOVERIES, DiscoveriesContext } from './discoveriesContext';
import type { DiscoveryId } from './discoveriesContext';

const FOUND_KEY = 'ras-os-discoveries';
const FIRST_VISIT_KEY = 'ras-os-first-visit';

const readFound = (): DiscoveryId[] => {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(FOUND_KEY) ?? '[]');
    return Array.isArray(stored) ? DISCOVERIES.filter((id) => stored.includes(id)) : [];
  } catch {
    return [];
  }
};

const writeFound = (found: DiscoveryId[]) => {
  try {
    localStorage.setItem(FOUND_KEY, JSON.stringify(found));
  } catch {
    // ignore: private mode / storage disabled
  }
};

const cameBackAnotherDay = (): boolean => {
  const today = new Date().toDateString();
  try {
    const firstVisit = localStorage.getItem(FIRST_VISIT_KEY);
    if (!firstVisit) localStorage.setItem(FIRST_VISIT_KEY, today);
    return firstVisit !== null && firstVisit !== today;
  } catch {
    return false;
  }
};

const foundAtStart = (): DiscoveryId[] => {
  const found = readFound();
  return cameBackAnotherDay() && !found.includes('comeback') ? [...found, 'comeback'] : found;
};

const withStored = (found: DiscoveryId[]): DiscoveryId[] => {
  const missing = readFound().filter((id) => !found.includes(id));
  return missing.length ? [...found, ...missing] : found;
};

export const DiscoveriesProvider = ({ children }: { children: ReactNode }) => {
  const [found, setFound] = useState(foundAtStart);

  const discover = useCallback((id: DiscoveryId) => {
    setFound((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  useEffect(() => {
    writeFound(withStored(found));
  }, [found]);

  useEffect(() => {
    const syncFromOtherFrames = () => setFound(withStored);
    window.addEventListener('storage', syncFromOtherFrames);
    return () => window.removeEventListener('storage', syncFromOtherFrames);
  }, []);

  const value = useMemo(() => ({ found, discover }), [found, discover]);

  return <DiscoveriesContext.Provider value={value}>{children}</DiscoveriesContext.Provider>;
};
