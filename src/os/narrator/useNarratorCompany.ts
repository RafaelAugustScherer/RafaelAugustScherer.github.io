import { useEffect, useRef } from 'react';
import { usePresence } from '../presence/presenceContext';
import type { SharedAction } from '../presence/protocol';
import { wasSaid } from './memory';
import { useNarrator } from './narratorContext';
import type { LineId } from './narratorContext';

const QUIET_MS = 5000;

const LINE_ABOUT: Record<SharedAction, LineId> = {
  wipe: 'othersWipe',
  sketch: 'othersSketch',
  bottom: 'othersBottom',
  bios: 'othersBios',
  room: 'othersRoom',
  detonation: 'othersDetonation',
};

export const useNarratorCompany = () => {
  const { mode, spoken, sayOnce } = useNarrator();
  const { others, heard } = usePresence();
  const hasCompany = others.length > 0;
  const mentioned = useRef('');

  useEffect(() => {
    const situation = `${hasCompany}:${heard}`;
    if (mode === 'off' || spoken || situation === mentioned.current) return;
    const lines: LineId[] = [];
    if (hasCompany) lines.push('company');
    if (heard) lines.push(LINE_ABOUT[heard]);
    const line = lines.find((id) => !wasSaid(id));
    if (!line) return;
    const timer = window.setTimeout(() => {
      mentioned.current = situation;
      sayOnce(line);
    }, QUIET_MS);
    return () => window.clearTimeout(timer);
  }, [mode, spoken, hasCompany, heard, sayOnce]);
};
