import type { LineId } from './narratorContext';

const SAID_KEY = 'ras-os-narrator-said';

const readSaid = (): LineId[] => {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(SAID_KEY) ?? '[]');
    return Array.isArray(stored) ? (stored as LineId[]) : [];
  } catch {
    return [];
  }
};

const saidThisVisit = new Set<LineId>();

export const heardIntroOnEarlierVisit = readSaid().includes('intro');

export const wasSaid = (id: LineId): boolean => saidThisVisit.has(id) || readSaid().includes(id);

export const rememberSaid = (id: LineId) => {
  saidThisVisit.add(id);
  try {
    localStorage.setItem(SAID_KEY, JSON.stringify([...new Set([...readSaid(), ...saidThisVisit])]));
  } catch {
    // ignore: private mode / storage disabled
  }
};
