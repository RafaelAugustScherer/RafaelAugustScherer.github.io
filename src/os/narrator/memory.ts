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

const said = new Set<LineId>(readSaid());

export const wasSaid = (id: LineId): boolean => said.has(id);

export const rememberSaid = (id: LineId) => {
  said.add(id);
  try {
    localStorage.setItem(SAID_KEY, JSON.stringify([...said]));
  } catch {
    // ignore: private mode / storage disabled
  }
};
